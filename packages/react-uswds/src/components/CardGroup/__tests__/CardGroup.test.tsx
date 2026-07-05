/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { CardGroup } from '../CardGroup';
import { Card } from '../../Card/Card';

describe('CardGroup', () => {
  it('renders without crashing', () => {
    render(<CardGroup />);
    expect(document.querySelector('.usa-card-group')).toBeInTheDocument();
  });

  it('has the usa-card-group class', () => {
    render(<CardGroup />);
    expect(document.querySelector('.usa-card-group')).toBeInTheDocument();
  });

  it('renders a <ul> element', () => {
    const { container } = render(<CardGroup />);
    expect(container.firstChild?.nodeName).toBe('UL');
  });

  it('renders children inside the group', () => {
    render(
      <CardGroup>
        <Card heading="Card one" />
        <Card heading="Card two" />
      </CardGroup>
    );
    expect(screen.getByText('Card one')).toBeInTheDocument();
    expect(screen.getByText('Card two')).toBeInTheDocument();
  });

  it('renders the correct number of card list items', () => {
    render(
      <CardGroup>
        <Card heading="A" />
        <Card heading="B" />
        <Card heading="C" />
      </CardGroup>
    );
    const items = document.querySelectorAll('.usa-card');
    expect(items).toHaveLength(3);
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <CardGroup>
        <Card heading="Card one" headingLevel="h3" />
        <Card heading="Card two" headingLevel="h3" />
      </CardGroup>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  describe('[P2-9] HTML attribute passthrough', () => {
    it('passes data-testid to the root ul', () => {
      const { getByTestId } = render(
        <CardGroup data-testid="my-group">
          <Card heading="Card" headingLevel="h3" />
        </CardGroup>
      );
      expect(getByTestId('my-group').tagName).toBe('UL');
    });

    it('passes aria-label to the root ul', () => {
      const { getByRole } = render(
        <CardGroup aria-label="Featured cards">
          <Card heading="Card" headingLevel="h3" />
        </CardGroup>
      );
      expect(getByRole('list', { name: 'Featured cards' })).toBeInTheDocument();
    });
  });
});
