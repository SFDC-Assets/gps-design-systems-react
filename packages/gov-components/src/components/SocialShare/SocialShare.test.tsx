/**
 * SocialShare — Test Suite
 * [USWDS] usa-social-share, usa-social-share__button; platform modifiers
 * [A11Y]  Section label; each button/link has accessible name including platform;
 *         icons aria-hidden; copy button confirmation state; email as mailto link
 * [LWS]   No inline handlers; copy uses navigator.clipboard (allowed in LWS)
 * Spec: docs/component-requirements/social-share.md
 */
import { render, screen, act, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { SocialShare } from './SocialShare';

describe('SocialShare — USWDS structure', () => {
  test('root has usa-social-share class', () => {
    const { container } = render(<SocialShare url="https://example.gov/page" />);
    assertUSWDSClass(container, 'usa-social-share');
  });
  test('each button/link has usa-social-share__button class', () => {
    const { container } = render(<SocialShare url="https://example.gov" platforms={['email', 'copy']} />);
    expect(container.querySelectorAll('.usa-social-share__button').length).toBeGreaterThan(0);
  });
});

describe('SocialShare — Rendering', () => {
  test('default label "Share this page" renders', () => {
    render(<SocialShare url="https://example.gov" />);
    expect(screen.getByText(/share this page/i)).toBeInTheDocument();
  });
  test('only specified platforms rendered', () => {
    render(<SocialShare url="https://example.gov" platforms={['email', 'copy']} />);
    expect(screen.getAllByRole('button').length + screen.getAllByRole('link').length).toBe(2);
  });
  test('email renders as mailto: link', () => {
    render(<SocialShare url="https://example.gov" title="Grant Notice" platforms={['email']} />);
    const link = screen.getByRole('link', { name: /email/i });
    expect(link.getAttribute('href')).toMatch(/^mailto:/);
    expect(link.getAttribute('href')).toContain('example.gov');
  });
  test('floating variant applies floating class', () => {
    const { container } = render(
      <SocialShare url="https://example.gov" platforms={['copy']} variant="floating" />
    );
    assertUSWDSClass(container, 'usa-social-share--floating');
  });
});

describe('SocialShare — Interactions', () => {
  test('copy button calls navigator.clipboard.writeText', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<SocialShare url="https://example.gov/page" platforms={['copy']} />);
    await user.click(screen.getByRole('button', { name: /copy/i }));
    expect(writeText).toHaveBeenCalledWith('https://example.gov/page');
  });
  test('copy button shows "Copied!" confirmation', async () => {
    vi.useFakeTimers();
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockResolvedValue(undefined) }, configurable: true,
    });
    render(<SocialShare url="https://example.gov" platforms={['copy']} />);
    // Use fireEvent to avoid userEvent's timer-based event batching under fake timers
    act(() => { fireEvent.click(screen.getByRole('button', { name: /copy/i })); });
    expect(screen.getByText(/copied/i)).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(2100); });
    expect(screen.queryByText(/copied/i)).toBeNull();
    vi.useRealTimers();
  });
  test('onShare fires on each platform action', async () => {
    const user = userEvent.setup();
    const onShare = vi.fn();
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockResolvedValue(undefined) }, configurable: true,
    });
    render(<SocialShare url="https://example.gov" platforms={['copy']} onShare={onShare} />);
    await user.click(screen.getByRole('button', { name: /copy/i }));
    expect(onShare).toHaveBeenCalledWith('copy');
  });
});

describe('SocialShare — Accessibility', () => {
  test('section has aria-label or aria-labelledby', () => {
    const { container } = render(<SocialShare url="https://example.gov" />);
    const section = container.querySelector('section, [role="group"]');
    expect(section?.getAttribute('aria-label') ?? section?.getAttribute('aria-labelledby')).toBeTruthy();
  });
  test('platform share links open in new window with accessible name', () => {
    render(<SocialShare url="https://example.gov" platforms={['twitter']} />);
    const link = screen.getByRole('link', { name: /share on twitter|twitter/i });
    expect(link).toHaveAttribute('target', '_blank');
  });
  test('icons are aria-hidden', () => {
    const { container } = render(<SocialShare url="https://example.gov" platforms={['email']} />);
    container.querySelectorAll('.usa-icon, svg').forEach(icon => {
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    });
  });
  test('axe: zero violations', async () => {
    const { container } = render(<SocialShare url="https://example.gov" platforms={['email', 'copy']} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ── [A11Y-3] SC 4.1.2(iii) — unique IDs required for aria-labelledby ──
// SocialShare uses a hardcoded headingId = 'social-share-label'. When two
// instances appear on the same page both sections emit id="social-share-label",
// creating duplicate IDs. The second aria-labelledby then points to an
// ambiguous reference — a clear SC 4.1.2(iii) violation.
// These tests are RED until useId() replaces the hardcoded constant.

describe('SocialShare — [A11Y-3] SC 4.1.2(iii) — aria-labelledby IDs must be unique', () => {
  test('two SocialShare instances on the same page have different aria-labelledby values', () => {
    const { container } = render(
      <div>
        <SocialShare url="https://example.gov/a" label="Share A" />
        <SocialShare url="https://example.gov/b" label="Share B" />
      </div>
    );

    const sections = container.querySelectorAll('section[aria-labelledby]');
    expect(sections.length).toBe(2);

    const firstId = sections[0].getAttribute('aria-labelledby');
    const secondId = sections[1].getAttribute('aria-labelledby');

    // Both must be non-empty
    expect(firstId).toBeTruthy();
    expect(secondId).toBeTruthy();

    // RED: currently both are 'social-share-label' — same value, duplicate IDs
    // GREEN after fix: useId() generates a unique value per instance
    expect(firstId).not.toBe(secondId);
  });

  test('each section\'s aria-labelledby points to its own heading paragraph', () => {
    const { container } = render(
      <div>
        <SocialShare url="https://example.gov/a" label="First share widget" />
        <SocialShare url="https://example.gov/b" label="Second share widget" />
      </div>
    );

    const sections = container.querySelectorAll('section[aria-labelledby]');
    sections.forEach((section) => {
      const id = section.getAttribute('aria-labelledby')!;
      const labelEl = container.querySelector(`#${CSS.escape(id)}`);
      expect(labelEl).toBeInTheDocument();
    });
  });
});

describe('SocialShare — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<SocialShare url="https://example.gov" />);
    assertNoInlineEventHandlers(container);
  });
});

// ── [SEC-4G] url prop sanitization ────────────────────────────────────────────
// SocialShare embeds the url prop into share hrefs. A javascript: or data:
// value in url could reach the DOM directly (email platform) or be injected into
// third-party share URLs as an open-redirect target (twitter/linkedin platforms).
// The url prop must be sanitized before use in any href context.

describe('SocialShare — [SEC-4G] url prop sanitization', () => {
  test('[SEC-4G] email href is safe (#) when url is javascript:', () => {
    render(<SocialShare url="javascript:alert(1)" platforms={['email']} />);
    const link = screen.getByRole('link', { name: /email/i });
    expect(link.getAttribute('href')).not.toMatch(/javascript/i);
  });

  test('[SEC-4G] email href is safe (#) when url is data:', () => {
    render(<SocialShare url="data:text/html,<script>alert(1)</script>" platforms={['email']} />);
    const link = screen.getByRole('link', { name: /email/i });
    expect(link.getAttribute('href')).not.toMatch(/^data:/i);
  });

  test('[SEC-4G] twitter share href is always https: regardless of url value', () => {
    render(<SocialShare url="javascript:alert(1)" platforms={['twitter']} />);
    const link = screen.getByRole('link', { name: /twitter/i });
    expect(link.getAttribute('href')).toMatch(/^https:/);
  });

  test('[SEC-4G] safe https: url is preserved in email href', () => {
    render(<SocialShare url="https://example.gov/page" platforms={['email']} />);
    const link = screen.getByRole('link', { name: /email/i });
    expect(link.getAttribute('href')).toMatch(/^mailto:/);
    expect(link.getAttribute('href')).toContain('example.gov');
  });
});
