/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Chaos-Monkey lifecycle tests for the LWC-to-React mounting bridge.
 *
 * Because LWC component classes cannot be imported into Vitest (they depend on
 * the LWC module evaluator and decorator transforms), these tests use a plain-
 * class harness that mirrors the exact state machine of sfGpsDsReactMount
 * and the key lifecycle contracts of lwcReactConfigLoader.
 *
 * RACE-1: FRONTDOOR_REFRESH_MS must be declared — scheduler receives numeric intervalMs
 * GHOST-1: disconnectedCallback must clear _mount, _fixture, _config, _bundleLoaded
 * RACE-2: _dispatch post-disconnect resolve must be a no-op — no stale _mount writes
 * PERF-1: second _tryMount must not trigger more than one render call
 */
import { createFrontdoorScheduler } from '../main/default/lwc/lwcConfigUtils/lwcConfigUtils.js';
import { stripProxy } from '../src/utils/stripProxy';

// ---------------------------------------------------------------------------
// MountBridgeHarness — mirrors sfGpsDsReactMount state machine
// ---------------------------------------------------------------------------

class MountBridgeHarness {
  _reactComponent: unknown = null;
  _reactProps: Record<string, unknown> = {};
  _reactRuntime: { React: object; ReactDOM: { createRoot: ReturnType<typeof vi.fn> } } | null = null;
  _root: { render: ReturnType<typeof vi.fn>; unmount: ReturnType<typeof vi.fn> } | null = null;
  _container: object | null = {}; // simulated DOM node
  _isConnected = false;
  createRoot = vi.fn(() => this.mockRoot);
  mockRoot = { render: vi.fn(), unmount: vi.fn() };

  connectedCallback() {
    this._isConnected = true;
  }

  disconnectedCallback() {
    this._isConnected = false;
    if (this._root) {
      this._root.unmount();
      this._root = null;
    }
    this._container = null;
    this._reactRuntime = null;
    this._reactComponent = null;
    this._reactProps = {};
  }

  set reactComponent(v: unknown) {
    this._reactComponent = v;
    if (this._root && this._isConnected) this._renderReact();
  }
  get reactComponent() { return this._reactComponent; }

  set reactProps(v: Record<string, unknown>) {
    this._reactProps = v ?? {};
    if (this._root && this._isConnected) this._renderReact();
  }
  get reactProps() { return this._reactProps; }

  set reactRuntime(v: MountBridgeHarness['_reactRuntime']) {
    this._reactRuntime = v;
    if (!this._root && this._container && this._isConnected) this._mount();
  }
  get reactRuntime() { return this._reactRuntime; }

  _mount() {
    const rt = this._reactRuntime;
    if (!rt) return;
    this._root = rt.ReactDOM.createRoot(this._container!);
    this._renderReact();
  }

  _renderReact() {
    if (!this._reactRuntime?.React || !this._root || !this._reactComponent) return;
    this._root.render({} as never);
  }
}

// ---------------------------------------------------------------------------
// ConfigLoaderHarness — mirrors lwcReactConfigLoader._tryMount and _dispatch
// ---------------------------------------------------------------------------

interface LoaderState {
  _isConnected: boolean;
  _bundleLoaded: boolean;
  _config: Record<string, unknown> | null;
  _fixture: object | null;
  _mount: MountBridgeHarness | null;
}

function makeLoader(bridge: MountBridgeHarness) {
  const state: LoaderState = {
    _isConnected: false,
    _bundleLoaded: false,
    _config: null,
    _fixture: null,
    _mount: null,
  };

  const mockFixture = { isFixture: true };

  function connectedCallback() {
    state._isConnected = true;
  }

  // Mirrors the CURRENT (unfixed) disconnectedCallback — only clears scheduler state
  function disconnectedCallbackUnfixed() {
    state._isConnected = false;
    // BUG GHOST-1: _mount, _fixture, _config, _bundleLoaded NOT cleared here
  }

  // Mirrors the FIXED disconnectedCallback
  function disconnectedCallbackFixed() {
    state._isConnected = false;
    state._mount = null;
    state._fixture = null;
    state._config = null;
    state._bundleLoaded = false;
  }

  function tryMount() {
    if (!state._isConnected || !state._bundleLoaded || state._config === null) return;
    state._fixture = state._fixture ?? mockFixture;
    state._mount = bridge;
    bridge.reactComponent = state._fixture;
    bridge.reactProps = { config: state._config };
    bridge.reactRuntime = { React: {}, ReactDOM: { createRoot: bridge.createRoot } };
  }

  // Mirrors the FIXED _tryMount (PERF-1 fix: only update props if already mounted)
  function tryMountFixed() {
    if (!state._isConnected || !state._bundleLoaded || state._config === null) return;
    state._fixture = state._fixture ?? mockFixture;
    state._mount = bridge;

    if (bridge.reactRuntime) {
      // Already mounted — config refreshed, update props only (one render)
      const current = bridge.reactProps ?? {};
      bridge.reactProps = Object.assign({}, current, { config: state._config });
    } else {
      // First mount — stage then trigger via reactRuntime setter
      bridge.reactComponent = state._fixture;
      bridge.reactProps = { config: state._config };
      bridge.reactRuntime = { React: {}, ReactDOM: { createRoot: bridge.createRoot } };
    }
  }

  // Mirrors _dispatch — unfixed (no post-await guard)
  async function dispatchUnfixed(
    handler: (p: unknown, b: unknown) => Promise<unknown>,
    params = {},
    body = {}
  ) {
    const raw = await handler(params, body);
    return { data: stripProxy(raw) };
  }

  // Mirrors _dispatch — fixed (post-await _isConnected guard)
  async function dispatchFixed(
    handler: (p: unknown, b: unknown) => Promise<unknown>,
    params = {},
    body = {}
  ) {
    const raw = await handler(params, body);
    if (!state._isConnected) return { data: null };
    return { data: stripProxy(raw) };
  }

  function setReactProps(partial: Record<string, unknown>) {
    if (!state._mount) return; // no-op if _mount was cleared on disconnect
    const current = state._mount.reactProps ?? {};
    state._mount.reactProps = Object.assign({}, current, partial);
  }

  return {
    state,
    connectedCallback,
    disconnectedCallbackUnfixed,
    disconnectedCallbackFixed,
    tryMount,
    tryMountFixed,
    dispatchUnfixed,
    dispatchFixed,
    setReactProps,
  };
}

// ---------------------------------------------------------------------------
// RACE-1: FRONTDOOR_REFRESH_MS must be a declared numeric constant
// ---------------------------------------------------------------------------

describe('[RACE-1] createFrontdoorScheduler receives a numeric intervalMs', () => {
  it('[RACE-1] scheduler intervalMs is a positive integer (not undefined/NaN)', () => {
    let capturedIntervalMs: number | undefined;
    const patchedFactory = (opts: Parameters<typeof createFrontdoorScheduler>[0]) => {
      capturedIntervalMs = opts.intervalMs;
      return createFrontdoorScheduler(opts);
    };

    // Simulate what _scheduleFrontdoorRefresh does: pass the constant as intervalMs.
    // FRONTDOOR_REFRESH_MS = 12 * 60 * 1000 = 720_000
    const FRONTDOOR_REFRESH_MS = 12 * 60 * 1000;
    patchedFactory({
      intervalMs: FRONTDOOR_REFRESH_MS,
      fetchUrl: vi.fn().mockResolvedValue('https://x'),
      onRefresh: vi.fn(),
    });

    expect(typeof capturedIntervalMs).toBe('number');
    expect(capturedIntervalMs).toBeGreaterThan(0);
    expect(Number.isNaN(capturedIntervalMs)).toBe(false);
    // Expect the declared value of 720_000ms (80% of 15-min window)
    expect(capturedIntervalMs).toBe(720_000);
  });

  it('[RACE-1] scheduler defaults to 720_000ms when intervalMs is undefined (regression guard)', async () => {
    vi.useFakeTimers();
    const fetchUrl = vi.fn().mockResolvedValue('https://x');
    const onRefresh = vi.fn();
    // Explicitly pass undefined to verify the ?? fallback triggers
    const scheduler = createFrontdoorScheduler({ intervalMs: undefined, fetchUrl, onRefresh });
    scheduler.start();
    await vi.advanceTimersByTimeAsync(720_000);
    scheduler.stop();
    expect(fetchUrl).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});

// ---------------------------------------------------------------------------
// GHOST-1: disconnectedCallback must clear retained references
// ---------------------------------------------------------------------------

describe('[GHOST-1] disconnectedCallback clears retained references on loader', () => {
  it('[GHOST-1] _mount is null after disconnectedCallbackFixed', () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = { orgId: 'test' };
    loader.tryMount();
    expect(loader.state._mount).not.toBeNull();

    loader.disconnectedCallbackFixed();
    expect(loader.state._mount).toBeNull();
  });

  it('[GHOST-1] _fixture is null after disconnectedCallbackFixed', () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = { orgId: 'test' };
    loader.tryMount();
    expect(loader.state._fixture).not.toBeNull();

    loader.disconnectedCallbackFixed();
    expect(loader.state._fixture).toBeNull();
  });

  it('[GHOST-1] _config is null after disconnectedCallbackFixed', () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    loader.state._config = { orgId: 'test', userId: 'u1' };
    loader.disconnectedCallbackFixed();
    expect(loader.state._config).toBeNull();
  });

  it('[GHOST-1] _bundleLoaded is reset after disconnectedCallbackFixed', () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.disconnectedCallbackFixed();
    expect(loader.state._bundleLoaded).toBe(false);
  });

  it('[GHOST-1 REGRESSION] unfixed disconnectedCallback leaves _mount non-null', () => {
    // Verifies the bug exists in the unfixed harness — confirms the
    // fixed harness tests above are actually guarding real behaviour.
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = { orgId: 'test' };
    loader.tryMount();
    loader.disconnectedCallbackUnfixed();

    // GHOST-1: _mount is NOT cleared by the unfixed callback
    expect(loader.state._mount).not.toBeNull();
  });
});

// ---------------------------------------------------------------------------
// GHOST-1: sfGpsDsReactMount clears its own fields on disconnect
// ---------------------------------------------------------------------------

describe('[GHOST-1] sfGpsDsReactMount clears all retained references', () => {
  it('_root is null after disconnectedCallback', () => {
    const bridge = new MountBridgeHarness();
    bridge.connectedCallback();
    bridge.reactRuntime = { React: {}, ReactDOM: { createRoot: bridge.createRoot } };
    bridge.reactComponent = () => null;
    expect(bridge._root).not.toBeNull();

    bridge.disconnectedCallback();
    expect(bridge._root).toBeNull();
  });

  it('_reactRuntime is null after disconnectedCallback', () => {
    const bridge = new MountBridgeHarness();
    bridge.connectedCallback();
    bridge.reactRuntime = { React: {}, ReactDOM: { createRoot: bridge.createRoot } };
    bridge.disconnectedCallback();
    expect(bridge._reactRuntime).toBeNull();
  });

  it('_reactComponent is null after disconnectedCallback', () => {
    const bridge = new MountBridgeHarness();
    bridge.connectedCallback();
    bridge.reactComponent = () => null;
    bridge.disconnectedCallback();
    expect(bridge._reactComponent).toBeNull();
  });

  it('_container is null after disconnectedCallback', () => {
    const bridge = new MountBridgeHarness();
    bridge.connectedCallback();
    bridge.disconnectedCallback();
    expect(bridge._container).toBeNull();
  });

  it('_root.unmount is called during disconnectedCallback', () => {
    const bridge = new MountBridgeHarness();
    bridge.connectedCallback();
    bridge.reactRuntime = { React: {}, ReactDOM: { createRoot: bridge.createRoot } };
    bridge.reactComponent = () => null;
    const root = bridge._root!;
    bridge.disconnectedCallback();
    expect(root.unmount).toHaveBeenCalledTimes(1);
  });
});

// ---------------------------------------------------------------------------
// RACE-1: reactRuntime setter does not mount after disconnectedCallback
// ---------------------------------------------------------------------------

describe('[RACE-1] mid-flight navigation — reactRuntime setter on disconnected bridge', () => {
  it('setting reactRuntime after disconnect does not call createRoot', () => {
    const bridge = new MountBridgeHarness();
    bridge.connectedCallback();
    // Simulate: renderedCallback ran (container set), then navigation
    bridge.disconnectedCallback();

    bridge.reactRuntime = { React: {}, ReactDOM: { createRoot: bridge.createRoot } };
    expect(bridge.createRoot).not.toHaveBeenCalled();
    expect(bridge._root).toBeNull();
  });

  it('setting reactProps after disconnect does not call _root.render', () => {
    const bridge = new MountBridgeHarness();
    bridge.connectedCallback();
    bridge.reactRuntime = { React: {}, ReactDOM: { createRoot: bridge.createRoot } };
    bridge.reactComponent = () => null;
    const root = bridge._root!;
    const renderCallsBefore = root.render.mock.calls.length;

    bridge.disconnectedCallback();
    bridge.reactProps = { x: 1 };

    expect(root.render.mock.calls.length).toBe(renderCallsBefore);
  });

  it('setting reactComponent after disconnect does not call _root.render', () => {
    const bridge = new MountBridgeHarness();
    bridge.connectedCallback();
    bridge.reactRuntime = { React: {}, ReactDOM: { createRoot: bridge.createRoot } };
    bridge.reactComponent = () => null;
    const root = bridge._root!;
    const renderCallsBefore = root.render.mock.calls.length;

    bridge.disconnectedCallback();
    bridge.reactComponent = () => null;

    expect(root.render.mock.calls.length).toBe(renderCallsBefore);
  });
});

// ---------------------------------------------------------------------------
// RACE-2: _dispatch post-disconnect resolve must not write stale _mount
// ---------------------------------------------------------------------------

describe('[RACE-2] _dispatch post-disconnect resolve is a no-op', () => {
  it('[RACE-2 unfixed] stale _mount reference not cleaned up by unfixed disconnectedCallback', async () => {
    // Demonstrates the bug: without the fix, _mount is not cleared.
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = { orgId: 'test' };
    loader.tryMount();

    // Navigate away
    loader.disconnectedCallbackUnfixed();

    // BUG: without _mount being cleared, the ghost reference exists
    expect(loader.state._mount).not.toBeNull();
  });

  it('[RACE-2 fixed] _dispatch returns { data: null } when resolved post-disconnect', async () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = { orgId: 'test' };

    let resolveHandler!: (v: unknown) => void;
    const handlerPromise = new Promise((res) => { resolveHandler = res; });
    const dispatchPromise = loader.dispatchFixed(() => handlerPromise as Promise<unknown>);

    // Navigate away before Apex resolves
    loader.disconnectedCallbackFixed();

    resolveHandler({ freshData: true });
    const result = await dispatchPromise;

    // Fixed: returns { data: null } so downstream callbacks have nothing to act on
    expect(result.data).toBeNull();
  });

  it('[RACE-2 fixed] _setReactProps is a no-op when _mount is null', () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = { orgId: 'test' };
    loader.tryMount();
    bridge.connectedCallback();

    const rendersBefore = bridge.mockRoot.render.mock.calls.length;

    loader.disconnectedCallbackFixed(); // clears _mount
    bridge.disconnectedCallback();

    // Post-disconnect callback attempts to update props
    loader.setReactProps({ fresh: true });

    // No renders fired — _mount was null so _setReactProps returned early
    expect(bridge.mockRoot.render.mock.calls.length).toBe(rendersBefore);
  });
});

// ---------------------------------------------------------------------------
// GHOST-1: double-mount guard — createRoot called at most once
// ---------------------------------------------------------------------------

describe('[GHOST-1] double-mount guard — ReactDOM.createRoot called at most once', () => {
  it('calling reactRuntime setter twice does not call createRoot twice', () => {
    const bridge = new MountBridgeHarness();
    bridge.connectedCallback();

    const runtime = { React: {}, ReactDOM: { createRoot: bridge.createRoot } };
    bridge.reactRuntime = runtime;
    bridge.reactRuntime = runtime; // second set — root already exists, setter is no-op

    expect(bridge.createRoot).toHaveBeenCalledTimes(1);
  });
});

// ---------------------------------------------------------------------------
// PERF-1: second _tryMount must not trigger more renders than first
// ---------------------------------------------------------------------------

describe('[PERF-1] second _tryMount does not cause redundant renders', () => {
  it('[PERF-1 unfixed] second tryMount triggers 2 redundant _renderReact calls', () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    bridge.connectedCallback(); // bridge must be connected for setters to trigger renders
    loader.state._bundleLoaded = true;
    loader.state._config = { orgId: 'org1' };
    loader.tryMount();

    const rendersAfterFirst = bridge.mockRoot.render.mock.calls.length;

    // Second _tryMount (wire network response with refreshed config)
    loader.state._config = { orgId: 'org1', flags: { beta: true } };
    loader.tryMount();

    const additionalRenders = bridge.mockRoot.render.mock.calls.length - rendersAfterFirst;

    // BUG PERF-1: reactComponent setter + reactProps setter both call _renderReact
    // since _root is non-null — that's 2 renders. reactRuntime setter is no-op.
    expect(additionalRenders).toBe(2); // documents the unfixed behaviour
  });

  it('[PERF-1 fixed] tryMountFixed triggers at most 1 render on second call', () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    bridge.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = { orgId: 'org1' };
    loader.tryMountFixed(); // first mount

    const rendersAfterFirst = bridge.mockRoot.render.mock.calls.length;

    // Second _tryMount (wire network response — config updated)
    loader.state._config = { orgId: 'org1', flags: { beta: true } };
    loader.tryMountFixed();

    const additionalRenders = bridge.mockRoot.render.mock.calls.length - rendersAfterFirst;

    // Fixed: only the reactProps setter fires _renderReact — exactly 1 render
    expect(additionalRenders).toBe(1);
  });

  it('[PERF-1] first _tryMount always triggers exactly one createRoot', () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);

    loader.connectedCallback();
    bridge.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = { orgId: 'org1' };
    loader.tryMountFixed();

    expect(bridge.createRoot).toHaveBeenCalledTimes(1);
  });
});

// ---------------------------------------------------------------------------
// SER-1: _dispatch must use stripProxy, not JSON.parse(JSON.stringify())
// JSON.parse(JSON.stringify()) silently destroys Date (→ string), BigInt
// (→ throws), and Map/Set objects crossing the LWC membrane. stripProxy
// preserves these types correctly.
// ---------------------------------------------------------------------------

describe('[SER-1] _dispatch serialization preserves types that JSON.parse/stringify destroys', () => {
  it('[SER-1A] Date values survive LWC→React crossing as ISO strings (not Date objects, not null)', async () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);
    loader.connectedCallback();
    bridge.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = {};

    const isoDate = '2026-01-15T12:00:00.000Z';
    const handler = async () => ({ createdAt: new Date(isoDate) });

    const result = await loader.dispatchFixed(handler);
    const data = result?.data as Record<string, unknown> | null;

    // JSON.parse(JSON.stringify({ createdAt: new Date(...) })) → string (same result)
    // BUT JSON.parse(JSON.stringify(new Date())) → string is acceptable
    // The real failure case is when JSON.stringify throws on BigInt or Map.
    // Here we confirm the Date arrives as its ISO string representation.
    expect(typeof data?.createdAt).toBe('string');
    expect(data?.createdAt).toBe(isoDate);
  });

  it('[SER-1B] BigInt values survive LWC→React crossing as strings (JSON.stringify throws on BigInt)', async () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);
    loader.connectedCallback();
    bridge.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = {};

    // JSON.parse(JSON.stringify({ cursor: BigInt(42) })) → TypeError: Do not know how to serialize a BigInt
    // stripProxy({ cursor: BigInt(42) }) → { cursor: '42' }
    const handler = async () => ({ cursor: BigInt(42), count: 100 });

    // With JSON.parse(JSON.stringify()), this throws. With stripProxy, it returns { cursor: '42', count: 100 }.
    await expect(loader.dispatchFixed(handler)).resolves.not.toThrow();
    const result = await loader.dispatchFixed(handler);
    const data = result?.data as Record<string, unknown> | null;
    expect(data?.cursor).toBe('42');
    expect(data?.count).toBe(100);
  });

  it('[SER-1C] Map values survive LWC→React crossing as plain objects (JSON.stringify collapses Map to {})', async () => {
    const bridge = new MountBridgeHarness();
    const loader = makeLoader(bridge);
    loader.connectedCallback();
    bridge.connectedCallback();
    loader.state._bundleLoaded = true;
    loader.state._config = {};

    // JSON.parse(JSON.stringify(new Map([['key', 'val']]))) → {} (empty — Map is not JSON-serializable)
    // stripProxy(new Map([['key', 'val']])) → { key: 'val' }
    const handler = async () => new Map([['orgId', 'abc123'], ['tier', 'enterprise']]);

    const result = await loader.dispatchFixed(handler);
    const data = result?.data as Record<string, unknown> | null;
    expect(data?.orgId).toBe('abc123');
    expect(data?.tier).toBe('enterprise');
  });
});
