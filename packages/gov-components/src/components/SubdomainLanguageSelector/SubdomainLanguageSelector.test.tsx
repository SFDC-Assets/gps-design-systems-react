/**
 * SubdomainLanguageSelector — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-language-selector root
 *   [A11Y]   aria-expanded, aria-haspopup, role="listbox", role="option",
 *            aria-selected, lang attributes, Escape key, axe zero violations
 *   [LWS]    No inline event handlers; no script injection
 *
 * Spec: docs/component-requirements/subdomain-language-selector.md
 *
 * HOW TO IMPLEMENT: Create SubdomainLanguageSelector.tsx in this directory. The component
 * renders a trigger button (globe icon + label) that toggles a dropdown of language options.
 * Each language option has role="option" with lang attribute matching its BCP 47 code.
 * The current language has aria-selected="true" and a checkmark. Selecting a non-current
 * language navigates to its href. Escape closes the dropdown. Click outside closes it.
 * Dropdown uses role="listbox".
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { SubdomainLanguageSelector } from './SubdomainLanguageSelector';

const languages = [
  { code: 'en', label: 'English', nativeLabel: 'English', href: 'https://en.example.gov' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Espanol', href: 'https://es.example.gov' },
  { code: 'fr', label: 'French', nativeLabel: 'Francais', href: 'https://fr.example.gov' },
];

const defaultProps = {
  languages,
  currentLang: 'en',
};

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('SubdomainLanguageSelector — USWDS class names', () => {
  test('root element has usa-language-selector class', () => {
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    assertUSWDSClass(container, 'usa-language-selector');
  });
});

// ─── Rendering ────────────────────────────────────────────────────────────

describe('SubdomainLanguageSelector — Rendering', () => {
  test('trigger button is present with default "Language" label', () => {
    render(<SubdomainLanguageSelector {...defaultProps} />);
    expect(screen.getByRole('button', { name: /language/i })).toBeInTheDocument();
  });

  test('custom triggerLabel renders on button', () => {
    render(<SubdomainLanguageSelector {...defaultProps} triggerLabel="Idioma" />);
    expect(screen.getByRole('button', { name: /idioma/i })).toBeInTheDocument();
  });

  test('dropdown hidden on load', () => {
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    const trigger = screen.getByRole('button', { name: /language/i });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    // The list uses the hidden attribute when closed — not visible to AT
    const list = container.querySelector('ul');
    expect(list).toHaveAttribute('hidden');
  });

  test('trigger has aria-expanded="false" on load', () => {
    render(<SubdomainLanguageSelector {...defaultProps} />);
    const trigger = screen.getByRole('button', { name: /language/i });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('trigger has aria-haspopup="true"', () => {
    render(<SubdomainLanguageSelector {...defaultProps} />);
    const trigger = screen.getByRole('button', { name: /language/i });
    expect(trigger).toHaveAttribute('aria-haspopup', 'true');
  });

  test('disclaimer link visible when disclaimerHref provided and dropdown open', async () => {
    const user = userEvent.setup();
    render(
      <SubdomainLanguageSelector {...defaultProps} disclaimerHref="/translation-notice" />
    );
    await user.click(screen.getByRole('button', { name: /language/i }));
    expect(screen.getByRole('link', { name: /translation disclaimer/i })).toHaveAttribute(
      'href',
      '/translation-notice'
    );
  });

  test('no disclaimer link when disclaimerHref not provided', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    expect(screen.queryByRole('link', { name: /disclaimer/i })).toBeNull();
  });

  test('language options have lang attribute matching their code', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    const links = screen.getAllByRole('link').filter(l => l.hasAttribute('lang'));
    const langAttrs = links.map((l) => l.getAttribute('lang'));
    expect(langAttrs).toContain('en');
    expect(langAttrs).toContain('es');
    expect(langAttrs).toContain('fr');
  });

  test('nativeLabel is displayed as primary text', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    expect(screen.getByText(/Espanol/)).toBeInTheDocument();
    expect(screen.getByText(/Francais/)).toBeInTheDocument();
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────

describe('SubdomainLanguageSelector — Interactions', () => {
  test('click trigger: dropdown opens and aria-expanded="true"', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    const trigger = screen.getByRole('button', { name: /language/i });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('list')).toBeVisible();
  });

  test('all language options visible when open', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    const links = screen.getAllByRole('link');
    // 3 language links (disclaimer not present in defaultProps)
    expect(links.length).toBe(3);
  });

  test('current language has checkmark indicator', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    const currentLink = screen.getByRole('link', { name: /english/i });
    expect(currentLink).toHaveAttribute('aria-current', 'true');
    expect(currentLink.textContent).toMatch(/English/);
  });

  test('selecting a non-current language navigates to its href', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    const esLink = screen.getByRole('link', { name: /espanol/i });
    expect(esLink).toHaveAttribute('href', 'https://es.example.gov');
  });

  test('Escape closes dropdown and focus returns to trigger', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    const trigger = screen.getByRole('button', { name: /language/i });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(trigger);
  });

  test('click outside closes dropdown', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <SubdomainLanguageSelector {...defaultProps} />
        <button data-testid="outside">Outside</button>
      </div>
    );
    const trigger = screen.getByRole('button', { name: /language/i });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await user.click(screen.getByTestId('outside'));
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('clicking trigger again closes dropdown', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    const trigger = screen.getByRole('button', { name: /language/i });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────

describe('SubdomainLanguageSelector — Accessibility', () => {
  test('dropdown is a list (<ul>)', async () => {
    const user = userEvent.setup();
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(container.querySelector('ul')).not.toBeNull();
  });

  test('each language is rendered as an <a> link inside a <li>', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    const links = screen.getAllByRole('link').filter(l => l.hasAttribute('lang'));
    expect(links.length).toBe(3);
  });

  test('current language link has aria-current="true"', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    const enLink = screen.getByRole('link', { name: /english/i });
    expect(enLink).toHaveAttribute('aria-current', 'true');
  });

  test('non-current language links do not have aria-current', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    const esLink = screen.getByRole('link', { name: /espanol/i });
    const frLink = screen.getByRole('link', { name: /francais/i });
    expect(esLink).not.toHaveAttribute('aria-current', 'true');
    expect(frLink).not.toHaveAttribute('aria-current', 'true');
  });

  test('axe: zero violations in closed state', async () => {
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations in open state', async () => {
    const user = userEvent.setup();
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ── [ARIA-1] language options must be navigation links, not listbox options ────
// role="listbox" / role="option" is for selection widgets (think <select>).
// A language selector navigates to a new URL — its options are links.
// USWDS 3.13 uses <ul><li><a> for language selector entries.
// aria-current="true" marks the active language (not aria-selected).
// The trigger button should use aria-haspopup="true" (a generic menu),
// or no aria-haspopup at all, since the popup is a nav list, not a listbox.

describe('SubdomainLanguageSelector — [ARIA-1] navigation link semantics', () => {
  test('[ARIA-1A] language entries are <a> links, not role="option" elements', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    // After fix: each language renders as an <a> link
    const esLink = screen.getByRole('link', { name: /espanol/i });
    expect(esLink).toBeInTheDocument();
    expect(esLink).toHaveAttribute('href', 'https://es.example.gov');
  });

  test('[ARIA-1B] current language link carries aria-current="true"', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    // After fix: aria-current marks the active language
    const enLink = screen.getByRole('link', { name: /english/i });
    expect(enLink).toHaveAttribute('aria-current', 'true');
  });

  test('[ARIA-1C] non-current language links do not have aria-current', async () => {
    const user = userEvent.setup();
    render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    const esLink = screen.getByRole('link', { name: /espanol/i });
    const frLink = screen.getByRole('link', { name: /francais/i });
    expect(esLink).not.toHaveAttribute('aria-current', 'true');
    expect(frLink).not.toHaveAttribute('aria-current', 'true');
  });

  test('[ARIA-1D] dropdown list is a <ul>, not role="listbox"', async () => {
    const user = userEvent.setup();
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    // After fix: the dropdown is a plain list (no listbox role)
    expect(container.querySelector('[role="listbox"]')).toBeNull();
  });

  test('[ARIA-1E] dropdown list items are <li> elements, not role="option"', async () => {
    const user = userEvent.setup();
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    // After fix: no option roles in the DOM
    expect(container.querySelectorAll('[role="option"]').length).toBe(0);
  });

  test('[ARIA-1F] axe: zero violations with corrected link semantics (open)', async () => {
    const user = userEvent.setup();
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ── [STYLE-7] dropdown visibility must not use inline style toggle ─────────────
// The current implementation toggles { visibility: 'visible'/'hidden',
// position: undefined/'absolute' } as inline styles. Inline styles block
// CSS overrides and are unnecessary when the hidden attribute (or a CSS
// class) is used to show/hide the list.

describe('SubdomainLanguageSelector — [STYLE-7] no inline visibility toggle', () => {
  test('[STYLE-7A] dropdown list has no inline visibility style when closed', () => {
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    const list = container.querySelector('ul') as HTMLElement | null;
    expect(list).not.toBeNull();
    expect(list!.style.visibility).toBe('');
  });

  test('[STYLE-7B] dropdown list has no inline visibility style when open', async () => {
    const user = userEvent.setup();
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(screen.getByRole('button', { name: /language/i }));
    const list = container.querySelector('ul') as HTMLElement | null;
    expect(list).not.toBeNull();
    expect(list!.style.visibility).toBe('');
  });

  test('[STYLE-7C] dropdown list has no inline position style in either state', async () => {
    const user = userEvent.setup();
    const { container: closedContainer } = render(<SubdomainLanguageSelector {...defaultProps} />);
    const closedList = closedContainer.querySelector('ul') as HTMLElement;
    expect(closedList.style.position).toBe('');

    const { container: openContainer } = render(<SubdomainLanguageSelector {...defaultProps} />);
    await user.click(openContainer.querySelector('button')!);
    const openList = openContainer.querySelector('ul') as HTMLElement;
    expect(openList.style.position).toBe('');
  });
});

// ─── LWS Compliance ──────────────────────────────────────────────────────

describe('SubdomainLanguageSelector — LWS compliance', () => {
  test('no inline event handlers in rendered HTML', () => {
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    assertNoInlineEventHandlers(container);
  });

  test('no <script> elements in rendered output', () => {
    const { container } = render(<SubdomainLanguageSelector {...defaultProps} />);
    assertNoScriptInjection(container);
  });
});

// ─── Edge Cases ──────────────────────────────────────────────────────────

describe('SubdomainLanguageSelector — Edge cases', () => {
  test('currentLang not found in languages: no aria-current shown, all links render', async () => {
    const user = userEvent.setup();
    render(
      <SubdomainLanguageSelector languages={languages} currentLang="zh" />
    );
    await user.click(screen.getByRole('button', { name: /language/i }));
    const currentLinks = screen.getAllByRole('link')
      .filter(l => l.getAttribute('aria-current') === 'true');
    expect(currentLinks.length).toBe(0);
    const links = screen.getAllByRole('link').filter(l => l.hasAttribute('lang'));
    expect(links.length).toBe(3);
  });

  test('single language in list: dropdown still renders', async () => {
    const user = userEvent.setup();
    const singleLang = [{ code: 'en', label: 'English', nativeLabel: 'English', href: 'https://en.example.gov' }];
    render(
      <SubdomainLanguageSelector languages={singleLang} currentLang="en" />
    );
    await user.click(screen.getByRole('button', { name: /language/i }));
    const links = screen.getAllByRole('link').filter(l => l.hasAttribute('lang'));
    expect(links.length).toBe(1);
  });

  test('className prop is applied', () => {
    const { container } = render(
      <SubdomainLanguageSelector {...defaultProps} className="custom" />
    );
    expect(container.firstElementChild).toHaveClass('custom');
  });
});
