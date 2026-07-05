/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Generic LWC bridge that mounts a React subtree into an unmanaged DOM node.
 * Design-system-agnostic — works with any React library bundle.
 *
 * Usage pattern:
 *   1. Import this component into an Experience Cloud page via a design-system
 *      config-loader subclass template (e.g. myDesignSystemConfigLoader).
 *   2. Pass `reactComponent` (a React component factory) and `reactProps`
 *      (a plain JSON-serializable object) as @api properties.
 *   3. Set `reactRuntime = { React, ReactDOM }` after importing the bundle
 *      from a static resource.
 *   4. The bridge mounts `React.createElement(reactComponent, reactProps)`
 *      into the lwc:dom="manual" container using `ReactDOM.createRoot`.
 *
 * Provider wrapping:
 *   This bridge renders the component directly — no design-system-specific
 *   Provider is injected here. The caller's makeFixture() is responsible for
 *   wrapping the component tree with any required context providers
 *   (e.g. a design-system Provider, GatewayProvider, AppConfigProvider).
 *
 * Shadow DOM:
 *   This component uses the default shadow DOM mode (not renderMode="light").
 *   lwc:dom="manual" requires shadow DOM — it is not supported in light DOM.
 *   Parent LWCs that embed this bridge must use this.template.querySelector
 *   to locate the bridge element (not this.querySelector).
 *
 * LWS notes:
 *   - React and ReactDOM must be available as ES modules (e.g. bundled into
 *     a static resource). They are NOT imported here because LWC's ESM
 *     resolver cannot resolve npm packages at component load time. Instead,
 *     the caller injects them via the `reactRuntime` property.
 *   - All DOM access is scoped to `this._container` (the manual-DOM div),
 *     which avoids LWS proxy issues with `document.getElementById`.
 *   - The parent LWC and this bridge must be in the same LWS namespace for
 *     property assignment to work through the proxy membrane.
 */
import { LightningElement, api } from "lwc";

export default class SfGpsDsReactMount extends LightningElement {
  /**
   * A React component (function or class) to render.
   * Pass via JavaScript — not usable from the Lightning App Builder.
   * Setting this after mount triggers an immediate re-render.
   */
  @api
  get reactComponent() {
    return this._reactComponent;
  }
  set reactComponent(v) {
    this._reactComponent = v;
    if (this._root && this._isConnected) {
      this._renderReact();
    }
  }
  _reactComponent = null;

  /**
   * Props to pass to the React component. Must be JSON-serializable.
   * Setting this after mount triggers an immediate re-render.
   */
  @api
  get reactProps() {
    return this._reactProps;
  }
  set reactProps(v) {
    this._reactProps = v ?? {};
    if (this._root && this._isConnected) {
      this._renderReact();
    }
  }
  _reactProps = {};

  /**
   * Injected React runtime: `{ React, ReactDOM }`.
   * Set this after the component renders. The setter will attempt to mount
   * the React tree immediately if the container is already in the DOM.
   *
   * Build the bundle entry with:
   *   import React from "react";
   *   import * as ReactDOM from "react-dom/client";
   *   // Example (USWDS):
   *   import * as dsLib from "@sfgps-ds/react-uswds";
   *   window.SfGpsDsUsGovBundle = { React, ReactDOM, dsLib };
   */
  @api
  get reactRuntime() {
    return this._reactRuntime;
  }
  set reactRuntime(v) {
    this._reactRuntime = v;
    // Mount immediately if renderedCallback already ran but could not mount
    // (race condition: async import in parent completes after first render).
    // _isConnected guards the case where the async import resolves after the
    // parent LWC was already disconnected — in that scenario _container is
    // null but _isConnected is also false, making the intent explicit.
    if (!this._root && this._container && this._isConnected) {
      this._mount();
    }
  }
  _reactRuntime = null;

  _root = null;
  _container = null;
  _isConnected = false;

  connectedCallback() {
    this._isConnected = true;
  }

  renderedCallback() {
    if (this._root) return; // already mounted

    this._container = this.template.querySelector(".sfgps-react-root");
    if (!this._container) return;

    // Only mount now if the runtime was injected before the first render
    // (e.g. bundle already in cache). If runtime is null the reactRuntime
    // setter will call _mount() once the async loadScript resolves — avoid
    // warning on the normal async path.
    if (this._reactRuntime) {
      this._mount();
    }
  }

  disconnectedCallback() {
    this._isConnected = false;
    if (this._root) {
      this._root.unmount();
      this._root = null;
    }
    this._container = null;
    // Null retained references so the React module namespace, component
    // factory, and props object are reachable only from the module cache —
    // not from the disconnected bridge instance. Without this, parent LWCs
    // that hold a field reference to the bridge (e.g. this._mount = ...) keep
    // the entire bundle in memory until the parent is also GC'd.
    this._reactRuntime = null;
    this._reactComponent = null;
    this._reactProps = {};
  }

  _mount() {
    const { React, ReactDOM } = this._reactRuntime ?? {};
    if (!React || !ReactDOM) {
      // eslint-disable-next-line no-console
      console.warn(
        "[sfGpsDsReactMount] reactRuntime not set — React tree will not mount. " +
          "Set `reactRuntime = { React, ReactDOM }` before or after the component renders."
      );
      return;
    }

    this._root = ReactDOM.createRoot(this._container);
    this._renderReact();
  }

  _renderReact() {
    const { React } = this._reactRuntime ?? {};
    if (!React || !this._root || !this._reactComponent) return;

    this._root.render(
      React.createElement(this._reactComponent, this._reactProps)
    );
  }
}
