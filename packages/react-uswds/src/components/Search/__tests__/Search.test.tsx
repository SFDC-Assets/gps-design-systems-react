/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Search } from '../Search';

describe('Search', () => {
  it('renders without crashing', () => {
    render(<Search />);
    expect(document.querySelector('.usa-search')).toBeInTheDocument();
  });

  it('has the usa-search class', () => {
    render(<Search />);
    expect(document.querySelector('.usa-search')).toBeInTheDocument();
  });

  it('renders the search input', () => {
    render(<Search fieldName="q" label="Search" />);
    expect(screen.getByRole('searchbox')).toBeInTheDocument();
  });

  it('renders the submit button', () => {
    render(<Search />);
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('uses defaultValue as initial input value', () => {
    render(<Search fieldName="q" defaultValue="initial query" />);
    expect(screen.getByRole('searchbox')).toHaveValue('initial query');
  });

  it('calls onSearch with the current value on form submit', () => {
    const onSearch = vi.fn();
    render(<Search fieldName="q" defaultValue="test" onSearch={onSearch} />);
    fireEvent.submit(document.querySelector('form')!);
    expect(onSearch).toHaveBeenCalledWith('test');
  });

  it('calls onChange as the input value changes', () => {
    const onChange = vi.fn();
    render(<Search fieldName="q" onChange={onChange} />);
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'hello' },
    });
    expect(onChange).toHaveBeenCalledWith('hello');
  });

  it('applies usa-search--big class for big size', () => {
    render(<Search size="big" />);
    expect(document.querySelector('.usa-search--big')).toBeInTheDocument();
  });

  it('applies no size modifier for medium (default) size', () => {
    render(<Search size="medium" />);
    expect(document.querySelector('.usa-search--big')).not.toBeInTheDocument();
    expect(
      document.querySelector('.usa-search--small')
    ).not.toBeInTheDocument();
  });

  it('uses custom buttonText on the submit button', () => {
    render(<Search buttonText="Go" />);
    expect(screen.getByText('Go')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <Search label="Search" fieldName="search" buttonText="Search" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── SC 1.3.1(iii): label/input association when fieldName is omitted ────────
  it('[A11Y-1] input has a non-empty id when fieldName is omitted', () => {
    render(<Search label="Search" />);
    const input = screen.getByRole('searchbox');
    expect(input.id).toBeTruthy();
  });

  it('[A11Y-1] label for attribute matches input id when fieldName is omitted', () => {
    render(<Search label="Find something" />);
    const input = screen.getByRole('searchbox');
    const label = document.querySelector('label');
    expect(label).toHaveAttribute('for', input.id);
  });

  it('[A11Y-1] has no axe violations when fieldName is omitted', async () => {
    const { container } = render(<Search label="Search" buttonText="Search" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
