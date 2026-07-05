/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { RadioGroup } from '../RadioGroup';
import { Radio } from '../Radio';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('RadioGroup', () => {
  it('renders a <fieldset> element', () => {
    const { container } = renderWithProvider(
      <RadioGroup legend="Preferred contact">
        <Radio label="Email" value="email" onChange={() => {}} />
      </RadioGroup>
    );
    expect(container.querySelector('fieldset')).toBeInTheDocument();
  });

  it('renders a <legend> with the provided text', () => {
    renderWithProvider(
      <RadioGroup legend="Choose one option">
        <Radio label="Email" value="email" onChange={() => {}} />
      </RadioGroup>
    );
    expect(screen.getByText('Choose one option').tagName).toBe('LEGEND');
  });

  it('applies usa-fieldset to fieldset and usa-legend to legend', () => {
    const { container } = renderWithProvider(
      <RadioGroup legend="Preferred contact">
        <Radio label="Email" value="email" onChange={() => {}} />
      </RadioGroup>
    );
    expect(container.querySelector('fieldset.usa-fieldset')).toBeInTheDocument();
    expect(container.querySelector('legend.usa-legend')).toBeInTheDocument();
  });

  it('legendSrOnly adds usa-sr-only to legend', () => {
    const { container } = renderWithProvider(
      <RadioGroup legend="Preferred contact" legendSrOnly>
        <Radio label="Email" value="email" onChange={() => {}} />
      </RadioGroup>
    );
    const legend = container.querySelector('legend');
    expect(legend).toHaveClass('usa-sr-only');
  });

  it('renders children inside the fieldset', () => {
    renderWithProvider(
      <RadioGroup legend="Preferred contact">
        <Radio label="Email" value="email" onChange={() => {}} />
        <Radio label="Phone" value="phone" onChange={() => {}} />
      </RadioGroup>
    );
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });

  it('renders without a legend when legend prop is omitted', () => {
    const { container } = renderWithProvider(
      <RadioGroup>
        <Radio label="Email" value="email" onChange={() => {}} />
      </RadioGroup>
    );
    expect(container.querySelector('legend')).not.toBeInTheDocument();
  });

  // USWDS a11y: fieldset+legend is the required pattern for grouped radio buttons
  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <RadioGroup legend="Choose one option">
        <Radio label="Email" value="email" onChange={() => {}} />
        <Radio label="Phone" value="phone" onChange={() => {}} />
      </RadioGroup>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
