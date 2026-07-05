/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Radio } from '../Radio';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('Radio', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<Radio />);
    expect(screen.getByRole('radio')).toBeInTheDocument();
  });

  it('renders controlled checked state', () => {
    renderWithProvider(
      <Radio label="Option A" value="a" checked onChange={() => {}} />
    );
    expect(screen.getByRole('radio')).toBeChecked();
  });

  it('fires onChange with { value, checked: true } when clicked', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <Radio
        label="Option A"
        value="a"
        checked={false}
        onChange={handleChange}
      />
    );
    fireEvent.click(screen.getByRole('radio'));
    expect(handleChange).toHaveBeenCalledWith({ value: 'a', checked: true });
  });

  it('renders label text and links it to the radio via htmlFor/id', () => {
    renderWithProvider(
      <Radio label="Option A" value="a" onChange={() => {}} />
    );
    const label = screen.getByText('Option A');
    const radio = screen.getByRole('radio');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', radio.id);
  });

  it('renders helpText as a label description span', () => {
    renderWithProvider(
      <Radio
        label="Option A"
        value="a"
        helpText="This is option A"
        onChange={() => {}}
      />
    );
    expect(screen.getByText('This is option A')).toBeInTheDocument();
  });

  it('disabled prop makes the native radio disabled', () => {
    renderWithProvider(
      <Radio label="Option A" value="a" disabled onChange={() => {}} />
    );
    expect(screen.getByRole('radio')).toBeDisabled();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <fieldset>
        <legend>Options</legend>
        <Radio label="Option A" value="a" onChange={() => {}} />
      </fieldset>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('tile prop applies wrapper class usa-radio--tile', () => {
    const { container } = renderWithProvider(
      <Radio label="Tile option" value="tile" tile onChange={() => {}} />
    );
    expect(container.querySelector('.usa-radio--tile')).toBeInTheDocument();
  });

  it('tile prop applies input class usa-radio__input--tile', () => {
    renderWithProvider(
      <Radio label="Tile option" value="tile" tile onChange={() => {}} />
    );
    const radio = screen.getByRole('radio');
    expect(radio).toHaveClass('usa-radio__input--tile');
  });

  it('value prop is set on the native input element', () => {
    renderWithProvider(
      <Radio label="Option A" value="abc" onChange={() => {}} />
    );
    expect(screen.getByRole('radio')).toHaveAttribute('value', 'abc');
  });

  it('fieldName prop is set as the name attribute on the native radio input', () => {
    renderWithProvider(
      <Radio
        label="Option A"
        value="a"
        fieldName="myGroup"
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('radio')).toHaveAttribute('name', 'myGroup');
  });

  it('multiple radios with the same fieldName share the same name attribute', () => {
    const { container } = renderWithProvider(
      <div>
        <Radio
          label="Option A"
          value="a"
          fieldName="group"
          onChange={() => {}}
        />
        <Radio
          label="Option B"
          value="b"
          fieldName="group"
          onChange={() => {}}
        />
      </div>
    );
    const radios = container.querySelectorAll("input[type='radio']");
    expect(radios).toHaveLength(2);
    expect(radios[0]).toHaveAttribute('name', 'group');
    expect(radios[1]).toHaveAttribute('name', 'group');
  });
});
