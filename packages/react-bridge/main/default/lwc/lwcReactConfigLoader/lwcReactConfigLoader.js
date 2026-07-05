/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * lwcReactConfigLoader — abstract base class for React-backed LWC components.
 * Design-system-agnostic — subclasses supply the bundle URL, assets URL, and
 * window global name for their specific design system.
 *
 * Coordinates @wire(getConfig) with loadScript/loadStyle so React never mounts
 * until both the IIFE bundle and the org config are available. Subclasses
 * override _bundleUrl, _assetsUrl, _bundleGlobalName, _makeFixture(),
 * _getInitialProps(), and _buildRoutes() only.
 *
 * Abstract getters (MUST be overridden by each design-system subclass):
 *   get _bundleUrl()          — return the @salesforce/resourceUrl value for the bundle
 *   get _assetsUrl()          — return the @salesforce/resourceUrl value for the assets
 *   get _bundleGlobalName()   — return the window global name (e.g. 'SfGpsDsUsGovBundle')
 *   get _assetsStylePath()    — return the CSS sub-path within the assets zip (e.g. '/css/uswds.min.css')
 *
 * Frontdoor URL refresh:
 *   Schedules ApexFrontdoorService.getFrontdoorUrl() at 80% of the 15-min token
 *   lifetime (~12 min). On success it merges { frontdoorUrl } into reactProps so
 *   AgentforceWidget reconnects transparently. Timer is cancelled on disconnect.
 *
 * Gateway dispatch:
 *   _dispatch(request) routes GatewayRequest objects to the Apex handlers returned
 *   by _buildRoutes(). Strips the LWS proxy membrane via JSON round-trip and
 *   normalises Apex error envelopes using the exported normalizeApexError helper.
 *   Subclasses swap backing services by returning a different routes map — React
 *   and the LWC template require zero changes.
 *
 * Usage (design-system subclass):
 *   import LwcReactConfigLoader from 'c/lwcReactConfigLoader';
 *   import BUNDLE from '@salesforce/resourceUrl/myDesignSystemBundle';
 *   import ASSETS from '@salesforce/resourceUrl/myDesignSystemAssets';
 *   export default class MyDsConfigLoader extends LwcReactConfigLoader {
 *     get _bundleUrl()          { return BUNDLE; }
 *     get _assetsUrl()          { return ASSETS; }
 *     get _bundleGlobalName()   { return 'MyDesignSystemBundle'; }
 *     get _assetsStylePath()    { return '/css/mydesignsystem.min.css'; }
 *     _makeFixture(runtime) { ... }
 *   }
 */
import { LightningElement, wire } from 'lwc';
import { loadScript, loadStyle } from 'lightning/platformResourceLoader';
import getConfig from '@salesforce/apex/AppConfigController.getConfig';
import getFrontdoorUrl from '@salesforce/apex/ApexFrontdoorService.getFrontdoorUrl';
// Pure utilities — no LWC deps, fully testable in Vitest.
// normalizeApexError and createFrontdoorScheduler are extracted here so they
// can be unit-tested without the LWC framework (CONFIG-1/CONFIG-3 fix).
import { normalizeApexError, createFrontdoorScheduler, stripProxy } from 'c/lwcConfigUtils';

export { normalizeApexError };

// 80% of the 15-minute Salesforce frontdoor URL lifetime (12 × 60 × 1_000 ms).
// Declared here so the constant is defined in the LWC module scope before
// _scheduleFrontdoorRefresh() references it — an undeclared identifier would
// be a ReferenceError in strict-mode LWC modules (RACE-1 fix).
const FRONTDOOR_REFRESH_MS = 12 * 60 * 1000;

export default class LwcReactConfigLoader extends LightningElement {
  _fixture = null;
  _config = null;
  _isConnected = false;
  _bundleLoaded = false;
  _mount = null;
  // _frontdoorScheduler replaces the raw _frontdoorTimer field.
  // createFrontdoorScheduler.start() always cancels any existing pending timer
  // before scheduling a new one — prevents the double-timer orphan that
  // occurred when _tryMount fired twice (wire cache hit + network response),
  // where the first timer handle was overwritten and leaked until it fired
  // on the disconnected component (CONFIG-3 fix).
  _frontdoorScheduler = null;

  connectedCallback() {
    this._isConnected = true;
    this._loadBundle();
  }

  disconnectedCallback() {
    this._isConnected = false;
    if (this._frontdoorScheduler !== null) {
      this._frontdoorScheduler.stop();
      this._frontdoorScheduler = null;
    }
    // GHOST-1 fix: clear all retained references so the disconnected LWC instance
    // and its child bridge are reachable only from the module cache, not from
    // any field on this object. Without this, parent LWCs that hold a field
    // reference to this component (e.g. via this._mount) prevent GC of the
    // entire React module namespace, fixture factory, and config object until
    // the parent is also collected — causing browser tab memory growth across
    // repeated navigations in long-lived public portal sessions.
    this._mount = null;
    this._fixture = null;
    this._config = null;
    this._bundleLoaded = false;
  }

  // Wire fires before or after _loadBundle resolves — _tryMount guards both.
  @wire(getConfig)
  _wiredConfig({ data, error }) {
    if (data) {
      // Strip LWS proxy membrane so React can read plain object properties.
      try {
        this._config = stripProxy(data);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('[lwcReactConfigLoader] Config serialization failed:', err);
        this._config = {};
      }
      this._tryMount();
    } else if (error) {
      // eslint-disable-next-line no-console
      console.error('[lwcReactConfigLoader] getConfig error:', error);
      this._config = {};
      this._tryMount();
    }
  }

  // ---------------------------------------------------------------------------
  // Abstract getters — MUST be overridden by each design-system subclass.
  // ---------------------------------------------------------------------------

  // Return the resolved @salesforce/resourceUrl value for the IIFE bundle.
  get _bundleUrl() { throw new Error('lwcReactConfigLoader: _bundleUrl not implemented — override in subclass'); }

  // Return the resolved @salesforce/resourceUrl value for the assets static resource.
  get _assetsUrl() { throw new Error('lwcReactConfigLoader: _assetsUrl not implemented — override in subclass'); }

  // Return the window global name assigned by the bundle entry script.
  // Example: 'SfGpsDsUsGovBundle' for the USWDS design system.
  get _bundleGlobalName() { throw new Error('lwcReactConfigLoader: _bundleGlobalName not implemented — override in subclass'); }

  // Return the CSS sub-path within the assets static resource.
  // Example: '/css/uswds.min.css' for USWDS, '/govuk-frontend.min.css' for UK GDS.
  get _assetsStylePath() { throw new Error('lwcReactConfigLoader: _assetsStylePath not implemented — override in subclass'); }

  async _loadBundle() {
    await Promise.all([
      loadScript(this, this._bundleUrl),
      loadStyle(this, this._assetsUrl + this._assetsStylePath),
    ]);
    if (!this._isConnected) return;
    this._bundleLoaded = true;
    this._tryMount();
  }

  _tryMount() {
    if (!this._isConnected || !this._bundleLoaded || this._config === null) return;
    var runtime = window[this._bundleGlobalName];
    this._fixture = this._fixture != null ? this._fixture : this._makeFixture(runtime);
    var mount = this.template.querySelector('c-sf-gps-ds-react-mount');
    if (!mount) return;
    this._mount = mount;

    if (mount.reactRuntime) {
      // PERF-1 fix: bridge is already mounted (second _tryMount from wire cache +
      // network). Setting all three properties unconditionally triggers three
      // setter paths — reactComponent and reactProps each call _renderReact()
      // while _root is non-null, producing two redundant commits. Only update
      // props; skip reactComponent (unchanged) and reactRuntime (already set).
      var current = mount.reactProps || {};
      mount.reactProps = Object.assign({}, current, this._getInitialProps());
    } else {
      // First mount: stage component and props, then fire runtime last so the
      // ReactDOM.createRoot → _renderReact sequence runs exactly once.
      mount.reactComponent = this._fixture;
      mount.reactProps = this._getInitialProps();
      mount.reactRuntime = {
        React: runtime.React,
        ReactDOM: runtime.ReactDOM,
      };
    }
    this._scheduleFrontdoorRefresh();
  }

  // ---------------------------------------------------------------------------
  // Overridable hooks
  // ---------------------------------------------------------------------------

  // Return a React component factory (function or class).
  // Receives the full bundle runtime object from window[this._bundleGlobalName].
  // The subclass extracts whatever design-system-specific exports it needs.
  _makeFixture(_runtime) {
    return function () { return null; };
  }

  // Return the initial reactProps object.
  // Default merges config so subclasses that only need config can skip this.
  _getInitialProps() {
    return { config: this._config };
  }

  // Return a routes map: { resourceName: { get: fn, post: fn, ... } }.
  // The default empty map is correct for config-only LWCs.
  _buildRoutes() {
    return {};
  }

  // ---------------------------------------------------------------------------
  // Gateway dispatch
  // ---------------------------------------------------------------------------

  async _dispatch(request) {
    var routes = this._buildRoutes();
    var route = routes[request.resource];
    if (!route) {
      return Promise.reject(new Error('No route for resource: ' + request.resource));
    }
    var method = request.method || 'get';
    var handler = route[method];
    if (!handler) {
      return Promise.reject(
        new Error('No handler for ' + method + ' on ' + request.resource)
      );
    }
    try {
      var raw = await handler(request.params, request.body);
      // RACE-2 fix: if the component was disconnected while the Apex call was
      // in flight, discard the result rather than writing it to the stale _mount
      // reference. Returning { data: null } is safe — all gateway callbacks must
      // already guard against null data (null is the initial TanStack Query state).
      if (!this._isConnected) return { data: null };
      return { data: stripProxy(raw) };
    } catch (err) {
      throw normalizeApexError(err);
    }
  }

  // Merge partial props into current reactProps and trigger a re-render.
  _setReactProps(partial) {
    if (!this._mount) return;
    var current = this._mount.reactProps || {};
    this._mount.reactProps = Object.assign({}, current, partial);
  }

  // ---------------------------------------------------------------------------
  // Frontdoor URL refresh
  // ---------------------------------------------------------------------------

  _scheduleFrontdoorRefresh() {
    var self = this;
    if (self._frontdoorScheduler === null) {
      self._frontdoorScheduler = createFrontdoorScheduler({
        intervalMs: FRONTDOOR_REFRESH_MS,
        fetchUrl: function () {
          return getFrontdoorUrl();
        },
        onRefresh: function (url) {
          if (self._isConnected) {
            self._setReactProps({ frontdoorUrl: url });
          }
        },
        onError: function (_e) {
          // Platform constraint: frontdoor URL expiry is terminal — no automatic
          // recovery after a failed refresh. The AgentforceWidget will surface
          // its own disconnected-session state. The user must reload the page
          // to obtain a new session token. See ARCHITECTURE.md §5.4.
          // eslint-disable-next-line no-console
          console.warn('[lwcReactConfigLoader] Frontdoor URL refresh failed — ' +
            'Agentforce session will expire. User must reload to reconnect.');
        },
      });
    }
    // start() cancels any existing pending timer before scheduling — safe to
    // call multiple times (e.g. _tryMount fires twice due to wire cache + network).
    self._frontdoorScheduler.start();
  }
}
