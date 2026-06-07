/**
 * Download — Test Suite
 * [USWDS] usa-download, usa-download__link, usa-download__filename, __type, __size
 * [A11Y]  Accessible name includes filename + type + size; download attribute;
 *         lang attribute for foreign-language documents
 * [LWS]   No inline handlers; link is plain <a> with download attribute
 * Spec: docs/component-requirements/download.md
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { Download } from './Download';

describe('Download — USWDS structure', () => {
  test('root has usa-download class', () => {
    const { container } = render(<Download href="/form.pdf" filename="Application Form 2025" />);
    assertUSWDSClass(container, 'usa-download');
  });
  test('link has usa-download__link class', () => {
    const { container } = render(<Download href="/form.pdf" filename="Application Form 2025" />);
    assertUSWDSClass(container, 'usa-download__link');
  });
  test('filename has usa-download__filename class', () => {
    const { container } = render(<Download href="/form.pdf" filename="Application Form 2025" />);
    assertUSWDSClass(container, 'usa-download__filename');
  });
  test('type badge has usa-tag class', () => {
    const { container } = render(
      <Download href="/form.pdf" filename="Application Form 2025" fileType="PDF" />
    );
    assertUSWDSClass(container, 'usa-tag');
  });
});

describe('Download — Rendering', () => {
  test('filename visible as link text', () => {
    render(<Download href="/form.pdf" filename="Application Form 2025" />);
    expect(screen.getByText(/Application Form 2025/)).toBeInTheDocument();
  });
  test('file type badge visible when fileType provided', () => {
    render(<Download href="/form.pdf" filename="Test" fileType="PDF" />);
    expect(screen.getByText('PDF')).toBeInTheDocument();
  });
  test('file type auto-detected from href extension', () => {
    render(<Download href="/report.docx" filename="Annual Report" />);
    expect(screen.getByText(/DOCX/i)).toBeInTheDocument();
  });
  test('file size visible when provided', () => {
    render(<Download href="/f.pdf" filename="Form" fileSize="2.3 MB" />);
    expect(screen.getByText(/2\.3 MB/)).toBeInTheDocument();
  });
  test('description text visible when provided', () => {
    render(<Download href="/f.pdf" filename="Form" description="Required for all new applicants" />);
    expect(screen.getByText(/Required for all new applicants/)).toBeInTheDocument();
  });
  test('no size text when fileSize omitted', () => {
    const { container } = render(<Download href="/f.pdf" filename="Form" />);
    expect(container.querySelector('.usa-download__size')).toBeNull();
  });
});

describe('Download — Behavior', () => {
  test('link has download attribute', () => {
    render(<Download href="/form.pdf" filename="Application Form" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('download');
  });
  test('download attribute uses custom string filename when provided', () => {
    render(<Download href="/form.pdf" filename="Form" download="my-form-2025.pdf" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('download', 'my-form-2025.pdf');
  });
  test('link href is correct', () => {
    render(<Download href="/form.pdf" filename="Form" />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/form.pdf');
  });
});

describe('Download — Accessibility', () => {
  test('accessible name includes filename and type and size', () => {
    render(<Download href="/f.pdf" filename="Budget Report" fileType="PDF" fileSize="1.2 MB" />);
    const link = screen.getByRole('link');
    const accessibleName = link.getAttribute('aria-label') ?? link.textContent ?? '';
    expect(accessibleName).toMatch(/Budget Report/);
    expect(accessibleName).toMatch(/PDF/);
    expect(accessibleName).toMatch(/1\.2 MB/);
  });
  test('lang attribute on link when document language differs from page', () => {
    render(<Download href="/f.pdf" filename="Formulario" lang="es" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('lang', 'es');
  });
  test('axe: zero violations', async () => {
    const { container } = render(
      <Download href="/form.pdf" filename="Application Form 2025" fileType="PDF" fileSize="1.2 MB" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Download — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<Download href="/form.pdf" filename="Form" />);
    assertNoInlineEventHandlers(container);
  });
});

describe('Download — Edge cases', () => {
  test('href with no extension: no type badge unless fileType provided', () => {
    const { container } = render(<Download href="/api/documents/123" filename="Document" />);
    const tag = container.querySelector('.usa-tag');
    expect(tag).toBeNull();
  });
  test('download=false: link has no download attribute', () => {
    render(<Download href="/f.pdf" filename="Form" download={false} />);
    expect(screen.getByRole('link')).not.toHaveAttribute('download');
  });
});
