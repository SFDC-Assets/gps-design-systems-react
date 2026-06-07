/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Nav } from '../Nav';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  nav: { closeAriaLabel: 'Fermer la navigation' },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

describe('Nav — i18n', () => {
  it('close button aria-label uses translated string', () => {
    render(<Nav />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Fermer la navigation');
  });
});
