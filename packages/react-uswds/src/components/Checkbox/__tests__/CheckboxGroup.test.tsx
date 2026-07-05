/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { CheckboxGroup } from '../CheckboxGroup';
import { Checkbox } from '../Checkbox';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('CheckboxGroup', () => {
  it('renders a <fieldset> element', () => {
    const { container } = renderWithProvider(
      <CheckboxGroup legend="Interests">
        <Checkbox label="Option A" value="a" onChange={() => {}} />
      </CheckboxGroup>
    );
    expect(container.querySelector('fieldset')).toBeInTheDocument();
  });

  it('renders a <legend> with the provided text', () => {
    renderWithProvider(
      <CheckboxGroup legend="Choose all that apply">
        <Checkbox label="Option A" value="a" onChange={() => {}} />
      </CheckboxGroup>
    );
    expect(screen.getByText('Choose all that apply').tagName).toBe('LEGEND');
  });

  it('applies usa-fieldset to fieldset and usa-legend to legend', () => {
    const { container } = renderWithProvider(
      <CheckboxGroup legend="Interests">
        <Checkbox label="Option A" value="a" onChange={() => {}} />
      </CheckboxGroup>
    );
    expect(container.querySelector('fieldset.usa-fieldset')).toBeInTheDocument();
    expect(container.querySelector('legend.usa-legend')).toBeInTheDocument();
  });

  it('legendSrOnly adds usa-sr-only to legend', () => {
    const { container } = renderWithProvider(
      <CheckboxGroup legend="Interests" legendSrOnly>
        <Checkbox label="Option A" value="a" onChange={() => {}} />
      </CheckboxGroup>
    );
    const legend = container.querySelector('legend');
    expect(legend).toHaveClass('usa-sr-only');
  });

  it('renders children inside the fieldset', () => {
    renderWithProvider(
      <CheckboxGroup legend="Interests">
        <Checkbox label="Option A" value="a" onChange={() => {}} />
        <Checkbox label="Option B" value="b" onChange={() => {}} />
      </CheckboxGroup>
    );
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
  });

  it('renders without a legend when legend prop is omitted', () => {
    const { container } = renderWithProvider(
      <CheckboxGroup>
        <Checkbox label="Option A" value="a" onChange={() => {}} />
      </CheckboxGroup>
    );
    expect(container.querySelector('legend')).not.toBeInTheDocument();
  });

  // USWDS a11y: fieldset+legend is the required pattern for grouped checkboxes
  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <CheckboxGroup legend="Choose all that apply">
        <Checkbox label="Option A" value="a" onChange={() => {}} />
        <Checkbox label="Option B" value="b" onChange={() => {}} />
      </CheckboxGroup>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
