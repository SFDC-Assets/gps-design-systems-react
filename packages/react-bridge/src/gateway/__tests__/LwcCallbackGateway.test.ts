/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { createLwcCallbackGateway } from '../LwcCallbackGateway';
import type { GatewayRequest } from '../types';

describe('LwcCallbackGateway', () => {
  it('get() calls dispatch with correct request shape', async () => {
    const dispatch = vi.fn().mockResolvedValue({ data: [] });
    const gw = createLwcCallbackGateway(dispatch);
    await gw.get('contacts', { id: '1' });
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({ resource: 'contacts', params: { id: '1' }, method: 'get' })
    );
  });

  it('post() passes body in request', async () => {
    const dispatch = vi.fn().mockResolvedValue({ data: {} });
    const gw = createLwcCallbackGateway(dispatch);
    await gw.post('cases', { subject: 'X' });
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({ resource: 'cases', body: { subject: 'X' }, method: 'post' })
    );
  });

  it('patch() passes id as param', async () => {
    const dispatch = vi.fn().mockResolvedValue({ data: {} });
    const gw = createLwcCallbackGateway(dispatch);
    await gw.patch('cases', '500X', { status: 'Closed' });
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({ resource: 'cases', params: { id: '500X' }, body: { status: 'Closed' }, method: 'patch' })
    );
  });

  it('dispatch rejection propagates', async () => {
    const dispatch = vi.fn().mockRejectedValue({ code: 'APEX_ERROR', message: 'fail' });
    const gw = createLwcCallbackGateway(dispatch);
    await expect(gw.get('contacts', {})).rejects.toMatchObject({ code: 'APEX_ERROR' });
  });
});
