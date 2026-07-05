/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { MockGateway } from '../MockGateway';

describe('MockGateway', () => {
  afterEach(() => {
    delete process.env.MOCK_LATENCY_MS;
    vi.useRealTimers();
  });

  it('.on() is chainable', () => {
    const gw = new MockGateway();
    const result = gw.on('a.get', () => []).on('b.get', () => []);
    expect(result).toBe(gw);
  });

  it('registered get handler resolves with data', async () => {
    const gw = new MockGateway();
    gw.on('contacts.get', (p: any) => [{ id: p.id }]);
    const res = await gw.get<any[]>('contacts', { id: '1' });
    expect(res.data).toEqual([{ id: '1' }]);
  });

  it('registered post handler called with body', async () => {
    const gw = new MockGateway();
    gw.on('cases.post', (_: any, b: any) => ({ id: '500', subject: b.subject }));
    const res = await gw.post<any>('cases', { subject: 'Test' });
    expect(res.data.subject).toBe('Test');
  });

  it('registered patch handler resolves', async () => {
    const gw = new MockGateway();
    gw.on('cases.patch', (p: any, b: any) => ({ id: p.id, ...b }));
    const res = await gw.patch<any>('cases', '500X', { status: 'Closed' });
    expect(res.data.id).toBe('500X');
  });

  it('delete resolves to void', async () => {
    const gw = new MockGateway();
    gw.on('cases.delete', () => undefined);
    await expect(gw.delete('cases', '500X')).resolves.toBeUndefined();
  });

  it('unregistered resource rejects with NOT_FOUND', async () => {
    const gw = new MockGateway();
    await expect(gw.get('unknown', {})).rejects.toMatchObject({ code: 'NOT_FOUND' });
  });

  it('wildcard *.get matches any resource', async () => {
    const gw = new MockGateway();
    gw.on('*.get', () => []);
    await expect(gw.get('anything', {})).resolves.toMatchObject({ data: [] });
  });

  it('handler error propagates as rejection', async () => {
    const gw = new MockGateway();
    gw.on('x.get', () => { throw new Error('handler fail'); });
    await expect(gw.get('x', {})).rejects.toThrow('handler fail');
  });

  it('MOCK_LATENCY_MS delays response', async () => {
    vi.useFakeTimers();
    process.env.MOCK_LATENCY_MS = '100';
    const gw = new MockGateway();
    gw.on('contacts.get', () => []);
    const promise = gw.get('contacts', {});
    // Should not have resolved yet
    let resolved = false;
    promise.then(() => { resolved = true; });
    await vi.advanceTimersByTimeAsync(50);
    expect(resolved).toBe(false);
    await vi.advanceTimersByTimeAsync(60);
    expect(resolved).toBe(true);
  });
});
