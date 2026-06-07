/**
 * CookieBanner — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-cookie-banner root, usa-button, usa-button--outline, usa-toggle
 *   [A11Y]   Focus on mount to Accept button; aria-dialog role; required toggles disabled;
 *            aria-describedby on category toggles; axe zero violations
 *   [LWS]    localStorage writes are expected (LWS-005 allowed); no inline handlers;
 *            no script injection
 *
 * Spec: docs/component-requirements/cookie-banner.md
 *
 * HOW TO IMPLEMENT: Create CookieBanner.tsx in this directory. The component renders a
 * consent banner with Accept All / Reject All buttons. When `categories` are provided,
 * a "Manage cookies" link toggles a manage view with per-category toggles. Consent state
 * is persisted to localStorage under `storageKey`. If localStorage already has a consent
 * record, the component renders null. Focus moves to the Accept button on mount.
 */

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers, assertNoScriptInjection, LWS_RULES } from '../../__tests__/setup/test-setup';
import { CookieBanner } from './CookieBanner';

const defaultProps = {
  onAcceptAll: vi.fn(),
  onRejectAll: vi.fn(),
  privacyPolicyHref: '/privacy',
};

const categories = [
  { id: 'functional', label: 'Functional', description: 'Required for site operation', required: true, defaultEnabled: true },
  { id: 'analytics', label: 'Analytics', description: 'Help us improve the site', required: false, defaultEnabled: false },
];

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('CookieBanner — USWDS class names', () => {
  test('root element has usa-cookie-banner class', () => {
    const { container } = render(<CookieBanner {...defaultProps} />);
    assertUSWDSClass(container, 'usa-cookie-banner');
  });

  test('Accept all button uses usa-button class', () => {
    render(<CookieBanner {...defaultProps} />);
    const btn = screen.getByRole('button', { name: /accept all/i });
    expect(btn.classList.contains('usa-button')).toBe(true);
  });

  test('Reject all button uses usa-button--outline class', () => {
    render(<CookieBanner {...defaultProps} />);
    const btn = screen.getByRole('button', { name: /reject all/i });
    expect(btn.classList.contains('usa-button--outline')).toBe(true);
  });
});

// ─── Rendering ────────────────────────────────────────────────────────────

describe('CookieBanner — Rendering', () => {
  test('renders null when localStorage already has consent', () => {
    localStorage.setItem('cookie-consent', JSON.stringify({ accepted: true }));
    const { container } = render(<CookieBanner {...defaultProps} />);
    expect(container.firstElementChild).toBeNull();
  });

  test('renders banner when no prior consent exists', () => {
    const { container } = render(<CookieBanner {...defaultProps} />);
    expect(container.firstElementChild).not.toBeNull();
  });

  test('privacy policy link is present', () => {
    render(<CookieBanner {...defaultProps} />);
    const link = screen.getByRole('link', { name: /privacy/i });
    expect(link).toHaveAttribute('href', '/privacy');
  });

  test('"Manage cookies" link shown only when categories provided', () => {
    render(<CookieBanner {...defaultProps} categories={categories} />);
    expect(screen.getByText(/manage cookies/i)).toBeInTheDocument();
  });

  test('"Manage cookies" link NOT shown when categories empty', () => {
    render(<CookieBanner {...defaultProps} categories={[]} />);
    expect(screen.queryByText(/manage cookies/i)).toBeNull();
  });

  test('"Manage cookies" link NOT shown when categories omitted', () => {
    render(<CookieBanner {...defaultProps} />);
    expect(screen.queryByText(/manage cookies/i)).toBeNull();
  });

  test('custom storageKey is used for reading existing consent', () => {
    localStorage.setItem('my-consent', JSON.stringify({ accepted: true }));
    const { container } = render(
      <CookieBanner {...defaultProps} storageKey="my-consent" />
    );
    expect(container.firstElementChild).toBeNull();
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────

describe('CookieBanner — Interactions', () => {
  test('Accept all: fires onAcceptAll callback', async () => {
    const user = userEvent.setup();
    const onAcceptAll = vi.fn();
    render(<CookieBanner {...defaultProps} onAcceptAll={onAcceptAll} />);
    await user.click(screen.getByRole('button', { name: /accept all/i }));
    expect(onAcceptAll).toHaveBeenCalledTimes(1);
  });

  test('Accept all: writes to localStorage', async () => {
    const user = userEvent.setup();
    render(<CookieBanner {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /accept all/i }));
    const stored = localStorage.getItem('cookie-consent');
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored!);
    expect(parsed.accepted).toBe(true);
  });

  test('Accept all: banner unmounts after click', async () => {
    const user = userEvent.setup();
    const { container } = render(<CookieBanner {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /accept all/i }));
    expect(container.querySelector('.usa-cookie-banner')).toBeNull();
  });

  test('Reject all: fires onRejectAll callback', async () => {
    const user = userEvent.setup();
    const onRejectAll = vi.fn();
    render(<CookieBanner {...defaultProps} onRejectAll={onRejectAll} />);
    await user.click(screen.getByRole('button', { name: /reject all/i }));
    expect(onRejectAll).toHaveBeenCalledTimes(1);
  });

  test('Reject all: writes to localStorage', async () => {
    const user = userEvent.setup();
    render(<CookieBanner {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /reject all/i }));
    const stored = localStorage.getItem('cookie-consent');
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored!);
    expect(parsed.rejected).toBe(true);
  });

  test('Reject all: banner unmounts after click', async () => {
    const user = userEvent.setup();
    const { container } = render(<CookieBanner {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /reject all/i }));
    expect(container.querySelector('.usa-cookie-banner')).toBeNull();
  });

  test('Manage view: clicking "Manage cookies" shows category toggles', async () => {
    const user = userEvent.setup();
    render(<CookieBanner {...defaultProps} categories={categories} />);
    await user.click(screen.getByText(/manage cookies/i));
    expect(screen.getByText('Functional')).toBeInTheDocument();
    expect(screen.getByText('Analytics')).toBeInTheDocument();
  });

  test('Manage view: required category toggle is disabled', async () => {
    const user = userEvent.setup();
    render(<CookieBanner {...defaultProps} categories={categories} />);
    await user.click(screen.getByText(/manage cookies/i));
    // Find the toggle/checkbox for the required category
    const functionalToggle = screen.getByRole('checkbox', { name: /functional/i });
    expect(functionalToggle).toBeDisabled();
    expect(functionalToggle).toBeChecked();
  });

  test('Manage view: optional category toggle is enabled and unchecked by default', async () => {
    const user = userEvent.setup();
    render(<CookieBanner {...defaultProps} categories={categories} />);
    await user.click(screen.getByText(/manage cookies/i));
    const analyticsToggle = screen.getByRole('checkbox', { name: /analytics/i });
    expect(analyticsToggle).not.toBeDisabled();
    expect(analyticsToggle).not.toBeChecked();
  });

  test('Save preferences: fires onSavePreferences with correct values', async () => {
    const user = userEvent.setup();
    const onSavePreferences = vi.fn();
    render(
      <CookieBanner
        {...defaultProps}
        categories={categories}
        onSavePreferences={onSavePreferences}
      />
    );
    await user.click(screen.getByText(/manage cookies/i));
    // Enable analytics
    const analyticsToggle = screen.getByRole('checkbox', { name: /analytics/i });
    await user.click(analyticsToggle);
    // Save
    await user.click(screen.getByRole('button', { name: /save cookie settings/i }));
    expect(onSavePreferences).toHaveBeenCalledWith(
      expect.objectContaining({ functional: true, analytics: true })
    );
  });

  test('Save preferences: banner unmounts after save', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <CookieBanner
        {...defaultProps}
        categories={categories}
        onSavePreferences={vi.fn()}
      />
    );
    await user.click(screen.getByText(/manage cookies/i));
    await user.click(screen.getByRole('button', { name: /save cookie settings/i }));
    expect(container.querySelector('.usa-cookie-banner')).toBeNull();
  });

  test('Back button returns to default view without saving', async () => {
    const user = userEvent.setup();
    const onSavePreferences = vi.fn();
    render(
      <CookieBanner
        {...defaultProps}
        categories={categories}
        onSavePreferences={onSavePreferences}
      />
    );
    await user.click(screen.getByText(/manage cookies/i));
    // In manage view, click Back
    await user.click(screen.getByRole('button', { name: /back/i }));
    // Should be back to default view
    expect(screen.getByRole('button', { name: /accept all/i })).toBeInTheDocument();
    expect(onSavePreferences).not.toHaveBeenCalled();
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────

describe('CookieBanner — Accessibility', () => {
  test('banner has role="dialog" with aria-label', () => {
    render(<CookieBanner {...defaultProps} />);
    const dialog = screen.getByRole('dialog', { name: /cookie consent/i });
    expect(dialog).toBeInTheDocument();
  });

  test('banner has aria-modal="false" (not a true modal)', () => {
    render(<CookieBanner {...defaultProps} />);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'false');
  });

  test('focus moves to Accept button on mount', async () => {
    render(<CookieBanner {...defaultProps} />);
    await waitFor(() => {
      const acceptBtn = screen.getByRole('button', { name: /accept all/i });
      expect(document.activeElement).toBe(acceptBtn);
    });
  });

  test('required category toggles have aria-disabled="true"', async () => {
    const user = userEvent.setup();
    render(<CookieBanner {...defaultProps} categories={categories} />);
    await user.click(screen.getByText(/manage cookies/i));
    const functionalToggle = screen.getByRole('checkbox', { name: /functional/i });
    expect(functionalToggle).toHaveAttribute('disabled');
  });

  test('category descriptions associated via aria-describedby', async () => {
    const user = userEvent.setup();
    render(<CookieBanner {...defaultProps} categories={categories} />);
    await user.click(screen.getByText(/manage cookies/i));
    const analyticsToggle = screen.getByRole('checkbox', { name: /analytics/i });
    const describedById = analyticsToggle.getAttribute('aria-describedby');
    expect(describedById).toBeTruthy();
    const descEl = document.getElementById(describedById!);
    expect(descEl?.textContent).toContain('Help us improve the site');
  });

  test('axe: zero violations in default view', async () => {
    const { container } = render(<CookieBanner {...defaultProps} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations in manage view', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <CookieBanner {...defaultProps} categories={categories} onSavePreferences={vi.fn()} />
    );
    await user.click(screen.getByText(/manage cookies/i));
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS Compliance ──────────────────────────────────────────────────────

describe('CookieBanner — LWS compliance', () => {
  test('no inline event handlers in rendered HTML', () => {
    const { container } = render(<CookieBanner {...defaultProps} />);
    assertNoInlineEventHandlers(container);
  });

  test('no <script> elements in rendered output', () => {
    const { container } = render(<CookieBanner {...defaultProps} />);
    assertNoScriptInjection(container);
  });

  test(`${LWS_RULES.localStorageScope}: localStorage.setItem called on consent (expected/allowed)`, async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    render(<CookieBanner {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /accept all/i }));
    expect(setItemSpy).toHaveBeenCalledWith('cookie-consent', expect.any(String));
  });
});

// ─── Edge Cases ──────────────────────────────────────────────────────────

describe('CookieBanner — Edge cases', () => {
  test('corrupted localStorage entry treated as no consent — banner shows', () => {
    localStorage.setItem('cookie-consent', 'not-valid-json{{{');
    const { container } = render(<CookieBanner {...defaultProps} />);
    expect(container.querySelector('.usa-cookie-banner')).not.toBeNull();
  });

  test('defaultOpen={false} renders null immediately', () => {
    const { container } = render(<CookieBanner {...defaultProps} defaultOpen={false} />);
    expect(container.firstElementChild).toBeNull();
  });

  test('localStorage unavailable does not crash component', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    expect(() => {
      render(<CookieBanner {...defaultProps} />);
    }).not.toThrow();
  });

  test('custom storageKey is used when writing consent', async () => {
    const user = userEvent.setup();
    render(<CookieBanner {...defaultProps} storageKey="my-site-consent" />);
    await user.click(screen.getByRole('button', { name: /accept all/i }));
    expect(localStorage.getItem('my-site-consent')).not.toBeNull();
    expect(localStorage.getItem('cookie-consent')).toBeNull();
  });
});
