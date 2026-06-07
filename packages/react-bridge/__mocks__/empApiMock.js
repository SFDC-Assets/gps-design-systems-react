// Mock for lightning/empApi — used by Vitest (cannot run in Node).
// Individual tests override these with vi.mocked() or vi.fn().replace().
import { vi } from 'vitest';

export const subscribe = vi.fn();
export const unsubscribe = vi.fn();
export const onError = vi.fn();
export const isEmpEnabled = vi.fn();
