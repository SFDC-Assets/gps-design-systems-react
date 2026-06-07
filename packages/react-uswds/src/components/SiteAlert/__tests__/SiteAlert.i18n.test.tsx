/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { SiteAlert } from '../SiteAlert';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  siteAlert: { closeAriaLabel: "Fermer l'alerte" },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

describe('SiteAlert — i18n', () => {
  it('close button aria-label uses translated string', () => {
    render(<SiteAlert heading="Notice" dismissible>Info</SiteAlert>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', "Fermer l'alerte");
  });
});
