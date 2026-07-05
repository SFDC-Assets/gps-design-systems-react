/// <reference types="@testing-library/jest-dom" />
/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { LanguageSelector } from '../LanguageSelector';

const LANGUAGES = [
  { lang: 'en', label: 'English', href: '/?lang=en' },
  { lang: 'es', label: 'Español', href: '/?lang=es' },
  { lang: 'zh-TW', label: '繁體中文', href: '/?lang=zh-TW' },
];

describe('LanguageSelector', () => {
  // ── Rendering ─────────────────────────────────────────────────────────────

  it('renders a nav landmark', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('renders a link for each language (visible after opening submenu)', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    expect(screen.getAllByRole('link')).toHaveLength(3);
  });

  it('renders the label text of each language', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    expect(screen.getByText('English')).toBeInTheDocument();
    expect(screen.getByText('Español')).toBeInTheDocument();
    expect(screen.getByText('繁體中文')).toBeInTheDocument();
  });

  it('renders with no languages without crashing', () => {
    render(<LanguageSelector languages={[]} />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  // ── ARIA ──────────────────────────────────────────────────────────────────

  it('nav has default aria-label "Language selector"', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    expect(screen.getByRole('navigation')).toHaveAttribute(
      'aria-label',
      'Language selector'
    );
  });

  it('nav uses a custom ariaLabel when provided', () => {
    render(<LanguageSelector languages={LANGUAGES} ariaLabel="Idioma" />);
    expect(screen.getByRole('navigation')).toHaveAttribute(
      'aria-label',
      'Idioma'
    );
  });

  it('each link has a lang attribute matching its language code', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const esLink = screen.getByText('Español').closest('a');
    expect(esLink).toHaveAttribute('lang', 'es');
  });

  it('each link has a hrefLang attribute', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const zhLink = screen.getByText('繁體中文').closest('a');
    expect(zhLink).toHaveAttribute('hrefLang', 'zh-TW');
  });

  it('current language link has aria-current="page"', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="es" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const esLink = document.querySelector('.usa-language__submenu a[lang="es"]')!;
    expect(esLink).toHaveAttribute('aria-current', 'page');
  });

  it('non-current links do not have aria-current', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="es" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const enLink = document.querySelector('.usa-language__submenu a[lang="en"]')!;
    expect(enLink).not.toHaveAttribute('aria-current');
  });

  it('current language link has usa-current class', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const enLink = document.querySelector('.usa-language__submenu a[lang="en"]')!;
    expect(enLink).toHaveClass('usa-current');
  });

  it('non-current links do not have usa-current class', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const esLink = document.querySelector('.usa-language__submenu a[lang="es"]')!;
    expect(esLink).not.toHaveClass('usa-current');
  });

  // ── href ──────────────────────────────────────────────────────────────────

  it('each link points to its provided href', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const esLink = screen.getByText('Español').closest('a');
    expect(esLink).toHaveAttribute('href', '/?lang=es');
  });

  // ── Keyboard navigation ──────────────────────────────────────────────────

  it('ArrowRight moves focus to the next link when submenu is open', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const links = screen.getAllByRole('link');
    links[0].focus();
    fireEvent.keyDown(screen.getByRole('navigation'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(links[1]);
  });

  it('ArrowRight wraps focus from last to first link when submenu is open', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const links = screen.getAllByRole('link');
    links[2].focus();
    fireEvent.keyDown(screen.getByRole('navigation'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(links[0]);
  });

  it('ArrowLeft moves focus to the previous link when submenu is open', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const links = screen.getAllByRole('link');
    links[2].focus();
    fireEvent.keyDown(screen.getByRole('navigation'), { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(links[1]);
  });

  it('ArrowLeft wraps focus from first to last link when submenu is open', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const links = screen.getAllByRole('link');
    links[0].focus();
    fireEvent.keyDown(screen.getByRole('navigation'), { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(links[2]);
  });

  it('ArrowRight does nothing when focus is not on a language link', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    // Focus is on document.body, not on any link — should not throw
    expect(() =>
      fireEvent.keyDown(screen.getByRole('navigation'), { key: 'ArrowRight' })
    ).not.toThrow();
  });

  it('non-arrow keys are not intercepted', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const links = screen.getAllByRole('link');
    links[0].focus();
    // Enter should not move focus
    fireEvent.keyDown(screen.getByRole('navigation'), { key: 'Enter' });
    expect(document.activeElement).toBe(links[0]);
  });

  it('primary list uses usa-accordion class', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    expect(document.querySelector('.usa-language__primary.usa-accordion')).toBeInTheDocument();
  });

  it('renders correctly with a single language', () => {
    render(
      <LanguageSelector
        languages={[{ lang: 'en', label: 'English', href: '/' }]}
        currentLang="en"
      />
    );
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    expect(screen.getAllByRole('link')).toHaveLength(1);
    const enLink = document.querySelector('.usa-language__submenu a[lang="en"]')!;
    expect(enLink).toHaveAttribute('aria-current', 'page');
  });

  it('renders correctly when no language matches currentLang', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="de" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const links = screen.getAllByRole('link');
    links.forEach((link) => expect(link).not.toHaveAttribute('aria-current'));
  });

  // ── Accessibility ─────────────────────────────────────────────────────────

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <LanguageSelector languages={LANGUAGES} currentLang="en" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── ARIA current token (HIGH-01) ─────────────────────────────────────────
  // WCAG 4.1.2 / ARIA 1.2 §6.6.4: aria-current="page" is the correct token
  // for a navigation link representing the current page/language.
  // aria-current="true" is technically valid but AT announces it literally as
  // "true" rather than the natural "current page" announcement.

  it('[HIGH-01] aria-current uses "page" token, not "true"', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const currentLink = document.querySelector('.usa-language__submenu a[lang="en"]')!;
    expect(currentLink).toHaveAttribute('aria-current', 'page');
    expect(currentLink).not.toHaveAttribute('aria-current', 'true');
  });

  it('[HIGH-01] non-current links have no aria-current attribute at all', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" />);
    const esLink = screen.getByText('Español').closest('a');
    expect(esLink).not.toHaveAttribute('aria-current');
  });

  // ── USWDS C2-1/C2-2: must use accordion/dropdown pattern for 3+ languages ─
  // USWDS usa-language-selector uses a <button aria-expanded aria-controls>
  // that reveals a submenu. A flat link list is wrong for 3+ languages.
  // The button must have class usa-language__primary-link and the submenu
  // must have class usa-language__submenu.
  // Ref: packages/usa-language-selector/src/usa-language-selector--three-or-more.twig

  it('[C2-1] renders a toggle button with class usa-language__primary-link', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" />);
    expect(
      document.querySelector('button.usa-language__primary-link')
    ).toBeInTheDocument();
  });

  it('[C2-1] toggle button has aria-expanded attribute', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" />);
    const btn = document.querySelector('button.usa-language__primary-link');
    expect(btn).toHaveAttribute('aria-expanded');
  });

  it('[C2-1] clicking toggle button opens the language submenu', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" />);
    const btn = document.querySelector('button.usa-language__primary-link')!;
    fireEvent.click(btn as HTMLElement);
    expect(
      document.querySelector('.usa-language__submenu')
    ).toBeInTheDocument();
  });

  // ── onChange callback ─────────────────────────────────────────────────────

  it('calls onChange with the selected LanguageOption when a language link is clicked', () => {
    const onChange = vi.fn();
    render(
      <LanguageSelector languages={LANGUAGES} currentLang="en" onChange={onChange} />
    );
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    fireEvent.click(screen.getByText('Español'));
    expect(onChange).toHaveBeenCalledOnce();
    expect(onChange).toHaveBeenCalledWith({
      lang: 'es',
      label: 'Español',
      href: '/?lang=es',
    });
  });

  it('does not throw when onChange is not provided and a link is clicked', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    expect(() => fireEvent.click(screen.getByText('Español'))).not.toThrow();
  });

  it('fires onChange for every language, not just non-current ones', () => {
    const onChange = vi.fn();
    render(
      <LanguageSelector languages={LANGUAGES} currentLang="en" onChange={onChange} />
    );
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    // Target the link specifically to avoid matching the button label text
    const enLink = document.querySelector('.usa-language__submenu a[lang="en"]')!;
    fireEvent.click(enLink);
    expect(onChange).toHaveBeenCalledWith({
      lang: 'en',
      label: 'English',
      href: '/?lang=en',
    });
  });

  it('[C2-2] container uses class usa-language__container (not usa-language-container)', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" />);
    expect(
      document.querySelector('.usa-language__container')
    ).toBeInTheDocument();
  });

  // ── [SEC-4E] href sanitization — LanguageSelector ─────────────────────────

  it('[SEC-4E] blocks javascript: protocol in language option href', () => {
    const malicious = [{ lang: 'xx', label: 'Pwn', href: 'javascript:alert(1)' }];
    render(<LanguageSelector languages={malicious} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const link = document.querySelector('.usa-language__submenu a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  it('[SEC-4E] blocks data: URI in language option href', () => {
    const malicious = [{ lang: 'xx', label: 'Pwn', href: 'data:text/html,<script>evil()</script>' }];
    render(<LanguageSelector languages={malicious} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const link = document.querySelector('.usa-language__submenu a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).not.toMatch(/^data:/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  // ── [A11Y-ROLE] SC 4.1.2(ii) — no redundant role="list" on <ul> ─────────────
  // A <ul> element already has the implicit ARIA role of "list". Adding an
  // explicit role="list" is redundant and should be removed.
  // ARIA 1.2 §G.3.1 — redundant roles should be omitted.

  it('[A11Y-ROLE] primary list does not have redundant explicit role="list"', () => {
    render(<LanguageSelector languages={LANGUAGES} />);
    const ul = document.querySelector('.usa-language__primary');
    expect(ul).toBeInTheDocument();
    expect(ul!.getAttribute('role')).not.toBe('list');
  });

  it('[SEC-4E] allows safe https: href through unchanged', () => {
    const safe = [{ lang: 'fr', label: 'Français', href: 'https://example.gov/?lang=fr' }];
    render(<LanguageSelector languages={safe} />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const link = document.querySelector('.usa-language__submenu a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('https://example.gov/?lang=fr');
  });
});
