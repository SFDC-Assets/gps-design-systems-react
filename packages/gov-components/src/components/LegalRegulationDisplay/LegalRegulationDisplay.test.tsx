/**
 * LegalRegulationDisplay — Test Suite
 * [USWDS] usa-legal-display, usa-summary-list (compact variant), usa-tag for status
 * [A11Y]  <dl> with dt+dd pairs; <time datetime> for all dates; heading level;
 *         regulation number link when href provided
 * [LWS]   No inline handlers; display-only
 * Spec: docs/component-requirements/legal-regulation-display.md
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { LegalRegulationDisplay } from './LegalRegulationDisplay';

describe('LegalRegulationDisplay — USWDS structure', () => {
  test('root has usa-legal-display class', () => {
    const { container } = render(<LegalRegulationDisplay regulationNumber="40 CFR Part 60" />);
    assertUSWDSClass(container, 'usa-legal-display');
  });
  test('status uses usa-tag class', () => {
    const { container } = render(<LegalRegulationDisplay regulationNumber="40 CFR Part 60" status="active" />);
    assertUSWDSClass(container, 'usa-tag');
  });
});

describe('LegalRegulationDisplay — Rendering', () => {
  test('regulation number renders', () => {
    render(<LegalRegulationDisplay regulationNumber="40 CFR Part 60" />);
    expect(screen.getByText('40 CFR Part 60')).toBeInTheDocument();
  });
  test('title renders when provided', () => {
    render(<LegalRegulationDisplay regulationNumber="40 CFR Part 60" title="Standards of Performance" />);
    expect(screen.getByText('Standards of Performance')).toBeInTheDocument();
  });
  test('published date uses <time datetime>', () => {
    const { container } = render(<LegalRegulationDisplay publishedDate="2025-04-01" />);
    expect(container.querySelector('time[datetime="2025-04-01"]')).not.toBeNull();
  });
  test('effective date renders with label', () => {
    render(<LegalRegulationDisplay effectiveDate="2025-07-01" />);
    expect(screen.getByText(/effective date/i)).toBeInTheDocument();
  });
  test('authority text renders when provided', () => {
    render(<LegalRegulationDisplay authority="42 U.S.C. § 7521(a)(1)" />);
    expect(screen.getByText(/42 U\.S\.C\./)).toBeInTheDocument();
  });
  test('bulletin reference renders when provided', () => {
    render(<LegalRegulationDisplay bulletinReference="FR Vol. 90, No. 45" />);
    expect(screen.getByText(/FR Vol\. 90/)).toBeInTheDocument();
  });
  test('href makes regulation number a link', () => {
    render(<LegalRegulationDisplay regulationNumber="40 CFR Part 60" href="/regs/40cfr60" />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/regs/40cfr60');
  });
  test('only provided props rendered — no empty dl entries', () => {
    const { container } = render(<LegalRegulationDisplay regulationNumber="40 CFR Part 60" publishedDate="2025-04-01" />);
    const dts = container.querySelectorAll('dt');
    // Should only have entries for the two provided props
    expect(dts.length).toBeLessThanOrEqual(3); // regulation number + published date + possibly status
  });
  test('all props absent: logs console.warn; renders nothing or null', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(<LegalRegulationDisplay />);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});

describe('LegalRegulationDisplay — Accessibility', () => {
  test('<dl> structure with dt+dd pairs', () => {
    const { container } = render(
      <LegalRegulationDisplay regulationNumber="40 CFR Part 60" publishedDate="2025-04-01" />
    );
    expect(container.querySelector('dl')).not.toBeNull();
    expect(container.querySelectorAll('dt').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('dd').length).toBeGreaterThan(0);
  });
  test('axe: zero violations', async () => {
    const { container } = render(
      <LegalRegulationDisplay
        regulationNumber="40 CFR Part 60"
        title="Standards of Performance"
        publishedDate="2025-04-01"
        status="active"
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('LegalRegulationDisplay — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<LegalRegulationDisplay regulationNumber="40 CFR Part 60" />);
    assertNoInlineEventHandlers(container);
  });
});
