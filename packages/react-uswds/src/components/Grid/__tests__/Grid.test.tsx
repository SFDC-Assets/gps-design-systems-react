/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Grid } from '../Grid';
import { GridContainer } from '../GridContainer';

// ── Grid ─────────────────────────────────────────────────────────────────────

describe('Grid', () => {
  it('renders a div element', () => {
    render(<Grid />);
    expect(document.querySelector('div')).toBeInTheDocument();
  });

  it('renders children', () => {
    render(<Grid><span>content</span></Grid>);
    expect(document.querySelector('span')).toBeInTheDocument();
  });

  it('applies grid-col-{n} class for numeric col', () => {
    render(<Grid col={6} />);
    expect(document.querySelector('.grid-col-6')).toBeInTheDocument();
  });

  it('applies grid-col-fill for col="fill"', () => {
    render(<Grid col="fill" />);
    expect(document.querySelector('.grid-col-fill')).toBeInTheDocument();
  });

  it('applies grid-col-auto for col="auto"', () => {
    render(<Grid col="auto" />);
    expect(document.querySelector('.grid-col-auto')).toBeInTheDocument();
  });

  it('applies tablet:grid-col-{n} class for tablet prop', () => {
    render(<Grid tablet={4} />);
    expect(document.querySelector('[class*="tablet:grid-col-4"]')).toBeInTheDocument();
  });

  it('applies desktop:grid-col-{n} class for desktop prop', () => {
    render(<Grid desktop={3} />);
    expect(document.querySelector('[class*="desktop:grid-col-3"]')).toBeInTheDocument();
  });

  it('applies grid-row class when row=true', () => {
    render(<Grid row />);
    expect(document.querySelector('.grid-row')).toBeInTheDocument();
  });

  it('does not apply grid-row class by default', () => {
    render(<Grid />);
    expect(document.querySelector('.grid-row')).not.toBeInTheDocument();
  });

  it('applies grid-gap class when gap=true', () => {
    render(<Grid gap />);
    expect(document.querySelector('.grid-gap')).toBeInTheDocument();
  });

  it('applies grid-gap-sm class when gap="sm"', () => {
    render(<Grid gap="sm" />);
    expect(document.querySelector('.grid-gap-sm')).toBeInTheDocument();
  });

  it('applies grid-gap-4 class when gap="4"', () => {
    render(<Grid gap="4" />);
    expect(document.querySelector('.grid-gap-4')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<Grid className="my-col" />);
    expect(document.querySelector('.my-col')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Grid col={6}><span>content</span></Grid>);
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ── GridContainer ─────────────────────────────────────────────────────────────

describe('GridContainer', () => {
  it('renders a div element', () => {
    render(<GridContainer />);
    expect(document.querySelector('div')).toBeInTheDocument();
  });

  it('applies grid-container class', () => {
    render(<GridContainer />);
    expect(document.querySelector('.grid-container')).toBeInTheDocument();
  });

  it('does not apply variant modifier for default variant', () => {
    render(<GridContainer />);
    expect(document.querySelector('.grid-container--widescreen')).not.toBeInTheDocument();
    expect(document.querySelector('.grid-container--narrow')).not.toBeInTheDocument();
  });

  it('applies grid-container--widescreen for variant=widescreen', () => {
    render(<GridContainer variant="widescreen" />);
    expect(document.querySelector('.grid-container--widescreen')).toBeInTheDocument();
  });

  it('applies grid-container--narrow for variant=narrow', () => {
    render(<GridContainer variant="narrow" />);
    expect(document.querySelector('.grid-container--narrow')).toBeInTheDocument();
  });

  it('renders children', () => {
    render(<GridContainer><Grid col={12}><span>inner</span></Grid></GridContainer>);
    expect(document.querySelector('span')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<GridContainer className="my-container" />);
    const el = document.querySelector('.grid-container');
    expect(el).toHaveClass('my-container');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <GridContainer><Grid col={6}><span>content</span></Grid></GridContainer>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
