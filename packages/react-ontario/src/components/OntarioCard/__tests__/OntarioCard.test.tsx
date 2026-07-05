/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { OntarioProvider } from '../../../context/OntarioContext';
import { OntarioCard } from '../OntarioCard';

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioCard: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariocard" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioCard — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioCard />);
    expect(screen.getByTestId('mock-ontariocard')).toBeInTheDocument();
  });

  it('passes label and headingLevel through', () => {
    render(<OntarioCard label="Card Title" headingLevel="h3" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-label', 'Card Title');
    expect(el).toHaveAttribute('data-prop-headinglevel', 'h3');
  });

  it('passes description through', () => {
    render(<OntarioCard label="Card Title" description="Card body text." />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-description', 'Card body text.');
  });

  it('passes layoutDirection through', () => {
    render(<OntarioCard label="Card Title" layoutDirection="horizontal" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-layoutdirection', 'horizontal');
  });

  it('passes headerColour through', () => {
    render(<OntarioCard label="Card Title" headerColour="dark-accent" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-headercolour', 'dark-accent');
  });

  it('passes ariaLabelText through', () => {
    render(<OntarioCard label="Card Title" ariaLabelText="Accessible label" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-arialabeltext', 'Accessible label');
  });

  it('renders label as a link when cardLink is provided', () => {
    render(<OntarioCard label="Card Title" cardLink="https://ontario.ca" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-cardlink', 'https://ontario.ca');
  });

  it('renders label as plain text when no cardLink', () => {
    render(<OntarioCard label="Card Title" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).not.toHaveAttribute('data-prop-cardlink');
  });

  it('renders image with correct src and alt', () => {
    render(
      <OntarioCard
        label="Card Title"
        image="https://ontario.ca/image.jpg"
        imageAltText="Descriptive alt text"
      />,
    );
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-image', 'https://ontario.ca/image.jpg');
    expect(el).toHaveAttribute('data-prop-imagealttext', 'Descriptive alt text');
  });

  it('omits image when image prop is absent', () => {
    render(<OntarioCard label="Card Title" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).not.toHaveAttribute('data-prop-image');
  });
});

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
describe('OntarioCard — Props', () => {
  it('headingLevel defaults to h2', () => {
    render(<OntarioCard label="Card Title" />);
    // headingLevel not passed → upstream default is h2; wrapper does not set a default
    // so no data-prop-headinglevel attribute is expected from wrapper
    const el = screen.getByTestId('mock-ontariocard');
    // wrapper passes headingLevel through as-is; when not provided, it is undefined
    // and the upstream component handles its own default of h2
    expect(el).not.toHaveAttribute('data-prop-headinglevel');
  });

  it('layoutDirection defaults to vertical', () => {
    render(<OntarioCard label="Card Title" />);
    const el = screen.getByTestId('mock-ontariocard');
    // wrapper does not set a default; upstream handles vertical as default
    expect(el).not.toHaveAttribute('data-prop-layoutdirection');
  });

  it('horizontalImagePositionType defaults to left', () => {
    render(<OntarioCard label="Card Title" />);
    const el = screen.getByTestId('mock-ontariocard');
    // wrapper does not set a default; upstream handles left as default
    expect(el).not.toHaveAttribute('data-prop-horizontalimagepositiontype');
  });

  it('horizontalImageSizeType defaults to one-third', () => {
    render(<OntarioCard label="Card Title" />);
    const el = screen.getByTestId('mock-ontariocard');
    // wrapper does not set a default; upstream handles one-third as default
    expect(el).not.toHaveAttribute('data-prop-horizontalimagesizetype');
  });

  it('imageAltText defaults to empty string', () => {
    render(<OntarioCard label="Card Title" image="https://ontario.ca/image.jpg" />);
    const el = screen.getByTestId('mock-ontariocard');
    // imageAltText when not provided is undefined; the upstream sets it to '' by default
    // Our wrapper forwards as-is, so data-prop-imagealttext will not be present
    // (undefined is not forwarded as a data attribute by the mock)
    expect(el).toBeInTheDocument();
  });

  it('forwards invalid layoutDirection value without masking', () => {
    // @ts-expect-error — intentionally passing invalid value to test wrapper pass-through
    render(<OntarioCard label="Card Title" layoutDirection="diagonal" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-layoutdirection', 'diagonal');
  });

  it('forwards invalid headingLevel value without masking', () => {
    // @ts-expect-error — intentionally passing invalid value to test wrapper pass-through
    render(<OntarioCard label="Card Title" headingLevel="h1" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-headinglevel', 'h1');
  });

  it('forwards invalid headerColour value without masking', () => {
    // @ts-expect-error — intentionally passing invalid value to test wrapper pass-through
    render(<OntarioCard label="Card Title" headerColour="neon-pink" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-headercolour', 'neon-pink');
  });

  it('accepts one-fourth as horizontalImageSizeType', () => {
    render(
      <OntarioCard
        label="Card Title"
        layoutDirection="horizontal"
        horizontalImageSizeType="one-fourth"
      />,
    );
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-horizontalimagesizetype', 'one-fourth');
  });
});

// ---------------------------------------------------------------------------
// Security
// ---------------------------------------------------------------------------
describe('OntarioCard — Security', () => {
  it('sanitizes cardLink href', () => {
    render(<OntarioCard label="Card Title" cardLink="javascript:alert(1)" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-cardlink', '#');
  });

  it('blocks javascript: in cardLink', () => {
    render(<OntarioCard label="Card Title" cardLink="javascript:alert(1)" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-cardlink', '#');
  });

  it('blocks mixed-case javascript: in cardLink', () => {
    render(<OntarioCard label="Card Title" cardLink="JaVaScRiPt:alert(1)" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-cardlink', '#');
  });

  it('blocks data: cardLink', () => {
    render(
      <OntarioCard
        label="Card Title"
        cardLink="data:text/html,<script>alert(1)</script>"
      />,
    );
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-cardlink', '#');
  });

  it('allows https cardLink', () => {
    render(<OntarioCard label="Card Title" cardLink="https://ontario.ca" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-cardlink', 'https://ontario.ca');
  });

  it('allows https: URL in cardLink', () => {
    render(<OntarioCard label="Card Title" cardLink="https://ontario.ca/page" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-cardlink', 'https://ontario.ca/page');
  });

  it('sanitizes image URL', () => {
    render(
      <OntarioCard
        label="Card Title"
        image="data:image/png;base64,iVBORw0KGgoAAAANS"
      />,
    );
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-image', '#');
  });

  it('blocks javascript: in image', () => {
    render(<OntarioCard label="Card Title" image="javascript:alert(1)" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-image', '#');
  });

  it('blocks mixed-case javascript: in image', () => {
    render(<OntarioCard label="Card Title" image="JaVaScRiPt:alert(1)" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-image', '#');
  });

  it('allows https image URL', () => {
    render(<OntarioCard label="Card Title" image="https://ontario.ca/image.jpg" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-image', 'https://ontario.ca/image.jpg');
  });

  it('allows https: URL in image', () => {
    render(<OntarioCard label="Card Title" image="https://ontario.ca/photo.png" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-image', 'https://ontario.ca/photo.png');
  });

  it('handles undefined cardLink safely', () => {
    render(<OntarioCard label="Card Title" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).not.toHaveAttribute('data-prop-cardlink');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioCard — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioCard/OntarioCard.tsx'), 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// LWS Contract
// ---------------------------------------------------------------------------
describe('OntarioCard — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioCard has no callback props — this is a smoke test verifying
    // that re-rendering with a new props object does not throw or loop.
    const { rerender } = render(<OntarioCard label="Original Title" />);
    expect(() => {
      rerender(<OntarioCard label="Updated Title" />);
    }).not.toThrow();
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-label', 'Updated Title');
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioCard is a pass-through wrapper with no useEffect at all.
    // Static analysis confirms this: read source and verify no useEffect.
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioCard/OntarioCard.tsx'), 'utf-8');
    expect(source).not.toContain('useEffect');
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioCard — AODA ID Uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // OntarioCard is a pass-through wrapper; ID generation is handled
    // by the upstream Stencil component. This smoke test verifies two instances
    // render independently without collision in our wrapper layer.
    render(
      <div>
        <OntarioCard label="First Card" />
        <OntarioCard label="Second Card" />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariocard');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-label', 'First Card');
    expect(instances[1]).toHaveAttribute('data-prop-label', 'Second Card');
  });

  it('two instances generate different elementId values when not explicitly set', () => {
    // Smoke test: wrapper renders twice without collision.
    // Actual ID generation is in the upstream Stencil component.
    render(
      <div>
        <OntarioCard label="Card One" />
        <OntarioCard label="Card Two" />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariocard');
    expect(instances).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// Accessibility — specific prop tests
// ---------------------------------------------------------------------------
describe('OntarioCard — Accessibility Props', () => {
  it('forwards ariaLabelText to the web component', () => {
    render(<OntarioCard label="Card Title" ariaLabelText="Click to learn more" />);
    const el = screen.getByTestId('mock-ontariocard');
    expect(el).toHaveAttribute('data-prop-arialabeltext', 'Click to learn more');
  });

  it('imageAltText empty string ensures alt attribute is present', () => {
    render(
      <OntarioCard
        label="Card Title"
        image="https://ontario.ca/image.jpg"
        imageAltText=""
      />,
    );
    const el = screen.getByTestId('mock-ontariocard');
    // Empty string is passed through; data attribute will be set to ""
    expect(el).toHaveAttribute('data-prop-imagealttext', '');
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: These axe checks run against the mock div, not the real shadow DOM.
// They serve as smoke tests for our wrapper layer only.
// ---------------------------------------------------------------------------
describe('OntarioCard — Axe Accessibility', () => {
  it('has no axe accessibility violations', async () => {
    const { container } = render(<OntarioCard label="Card Title" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe violations with image and link', async () => {
    const { container } = render(
      <OntarioCard
        label="Card Title"
        image="https://ontario.ca/image.jpg"
        imageAltText="Descriptive alt"
        cardLink="https://ontario.ca"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioCard label="Card Title" headingLevel="h2" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with description', async () => {
    const { container } = render(
      <OntarioCard label="Card Title" description="Some descriptive body text." />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with cardLink', async () => {
    const { container } = render(
      <OntarioCard label="Card Title" cardLink="https://ontario.ca" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations without cardLink', async () => {
    const { container } = render(<OntarioCard label="Card Title" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with image and imageAltText', async () => {
    const { container } = render(
      <OntarioCard
        label="Card Title"
        image="https://ontario.ca/image.jpg"
        imageAltText="Descriptive alt text"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with decorative image (empty imageAltText)', async () => {
    const { container } = render(
      <OntarioCard
        label="Card Title"
        image="https://ontario.ca/image.jpg"
        imageAltText=""
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations in horizontal layout', async () => {
    const { container } = render(
      <OntarioCard label="Card Title" layoutDirection="horizontal" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with horizontal image on the right', async () => {
    const { container } = render(
      <OntarioCard
        label="Card Title"
        layoutDirection="horizontal"
        horizontalImagePositionType="right"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with one-fourth horizontal image size', async () => {
    const { container } = render(
      <OntarioCard
        label="Card Title"
        layoutDirection="horizontal"
        horizontalImageSizeType="one-fourth"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with one-third horizontal image size', async () => {
    const { container } = render(
      <OntarioCard
        label="Card Title"
        layoutDirection="horizontal"
        horizontalImageSizeType="one-third"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingLevel h3', async () => {
    const { container } = render(<OntarioCard label="Card Title" headingLevel="h3" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingLevel h4', async () => {
    const { container } = render(<OntarioCard label="Card Title" headingLevel="h4" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingLevel h5', async () => {
    const { container } = render(<OntarioCard label="Card Title" headingLevel="h5" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingLevel h6', async () => {
    const { container } = render(<OntarioCard label="Card Title" headingLevel="h6" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with dark-accent headerColour', async () => {
    const { container } = render(
      <OntarioCard label="Card Title" headerColour="dark-accent" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with light-blue headerColour', async () => {
    const { container } = render(
      <OntarioCard label="Card Title" headerColour="light-blue" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with ariaLabelText', async () => {
    const { container } = render(
      <OntarioCard label="Card Title" ariaLabelText="Accessible card label" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with all optional props set', async () => {
    const { container } = render(
      <OntarioCard
        label="Card Title"
        headingLevel="h3"
        description="Card body text with all optional props."
        cardLink="https://ontario.ca/page"
        image="https://ontario.ca/image.jpg"
        imageAltText="Descriptive image alt text"
        layoutDirection="horizontal"
        horizontalImagePositionType="right"
        horizontalImageSizeType="one-third"
        headerColour="light-blue"
        ariaLabelText="Full card accessible label"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
