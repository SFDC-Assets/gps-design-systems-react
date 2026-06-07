/**
 * VirtualQueueEntry — Test Suite
 * [USWDS] usa-virtual-queue, usa-virtual-queue--available/--unavailable, usa-button
 * [A11Y]  aria-live for status changes; "Get in line" is a <button>; loading = aria-busy;
 *         fallback links keyboard accessible
 * [LWS]   No inline handlers; status managed by parent (consumer polls API)
 * Spec: docs/component-requirements/virtual-queue-entry.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { VirtualQueueEntry } from './VirtualQueueEntry';

describe('VirtualQueueEntry — USWDS structure', () => {
  test('root has usa-virtual-queue class', () => {
    const { container } = render(<VirtualQueueEntry status="available" onJoinQueue={vi.fn()} />);
    assertUSWDSClass(container, 'usa-virtual-queue');
  });
  test('available status has --available modifier', () => {
    const { container } = render(<VirtualQueueEntry status="available" onJoinQueue={vi.fn()} />);
    assertUSWDSClass(container, 'usa-virtual-queue--available');
  });
  test('unavailable status has --unavailable modifier', () => {
    const { container } = render(<VirtualQueueEntry status="unavailable" onJoinQueue={vi.fn()} />);
    assertUSWDSClass(container, 'usa-virtual-queue--unavailable');
  });
  test('"Get in line" button has usa-button class', () => {
    const { container } = render(<VirtualQueueEntry status="available" onJoinQueue={vi.fn()} />);
    assertUSWDSClass(container, 'usa-button');
  });
});

describe('VirtualQueueEntry — Rendering', () => {
  test('available: "Get in line" button visible', () => {
    render(<VirtualQueueEntry status="available" onJoinQueue={vi.fn()} />);
    expect(screen.getByRole('button', { name: /get in line/i })).toBeInTheDocument();
  });
  test('unavailable: "Get in line" button not rendered', () => {
    render(<VirtualQueueEntry status="unavailable" onJoinQueue={vi.fn()} />);
    expect(screen.queryByRole('button', { name: /get in line/i })).toBeNull();
  });
  test('unavailable: unavailability message shown', () => {
    render(<VirtualQueueEntry status="unavailable" onJoinQueue={vi.fn()} />);
    expect(screen.getByText(/virtual queue is currently unavailable|not available/i)).toBeInTheDocument();
  });
  test('custom unavailableMessage used when provided', () => {
    render(<VirtualQueueEntry status="unavailable" onJoinQueue={vi.fn()} unavailableMessage="Queue opens at 8am Monday." />);
    expect(screen.getByText('Queue opens at 8am Monday.')).toBeInTheDocument();
  });
  test('loading status: spinner shown; no button', () => {
    const { container } = render(<VirtualQueueEntry status="loading" onJoinQueue={vi.fn()} />);
    expect(screen.queryByRole('button', { name: /get in line/i })).toBeNull();
    expect(container.querySelector('[role="status"], .usa-spinner')).not.toBeNull();
  });
  test('estimatedWait shown when available and provided', () => {
    render(<VirtualQueueEntry status="available" onJoinQueue={vi.fn()} estimatedWait="About 15 minutes" />);
    expect(screen.getByText(/about 15 minutes/i)).toBeInTheDocument();
  });
  test('fallback channels shown when unavailable', () => {
    render(
      <VirtualQueueEntry
        status="unavailable"
        onJoinQueue={vi.fn()}
        fallbackChannels={[{ label: 'Call us', href: 'tel:18005551234' }]}
      />
    );
    expect(screen.getByRole('link', { name: /call us/i })).toBeInTheDocument();
  });
});

describe('VirtualQueueEntry — Interactions', () => {
  test('clicking "Get in line" fires onJoinQueue', async () => {
    const user = userEvent.setup();
    const onJoinQueue = vi.fn();
    render(<VirtualQueueEntry status="available" onJoinQueue={onJoinQueue} />);
    await user.click(screen.getByRole('button', { name: /get in line/i }));
    expect(onJoinQueue).toHaveBeenCalledTimes(1);
  });
  test('clicking also opens queueUrl in new tab when provided', async () => {
    const user = userEvent.setup();
    const windowOpen = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(
      <VirtualQueueEntry
        status="available"
        onJoinQueue={vi.fn()}
        queueUrl="https://queue.dmv.gov"
      />
    );
    await user.click(screen.getByRole('button', { name: /get in line/i }));
    expect(windowOpen).toHaveBeenCalledWith('https://queue.dmv.gov', '_blank', expect.any(String));
    windowOpen.mockRestore();
  });
});

describe('VirtualQueueEntry — Accessibility', () => {
  test('status region has aria-live for announcements', () => {
    const { container } = render(<VirtualQueueEntry status="available" onJoinQueue={vi.fn()} />);
    const liveEl = container.querySelector('[aria-live]');
    expect(liveEl).not.toBeNull();
  });
  test('loading state has aria-busy="true"', () => {
    const { container } = render(<VirtualQueueEntry status="loading" onJoinQueue={vi.fn()} />);
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
  });
  test('axe: zero violations (available)', async () => {
    const { container } = render(<VirtualQueueEntry status="available" onJoinQueue={vi.fn()} />);
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations (unavailable)', async () => {
    const { container } = render(
      <VirtualQueueEntry
        status="unavailable"
        onJoinQueue={vi.fn()}
        fallbackChannels={[{ label: 'Call us', href: 'tel:18005551234' }]}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('VirtualQueueEntry — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<VirtualQueueEntry status="available" onJoinQueue={vi.fn()} />);
    assertNoInlineEventHandlers(container);
  });
  test('LWS-005: no localStorage writes', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<VirtualQueueEntry status="available" onJoinQueue={vi.fn()} />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
