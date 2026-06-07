/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { SubdomainLanguageSelector } from '../SubdomainLanguageSelector';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  subdomainLanguageSelector: {
    triggerLabel: 'Choisir une langue',
  },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

const languages = [
  { label: 'English', href: '/en' },
  { label: 'Français', href: '/fr' },
];

describe('SubdomainLanguageSelector — i18n', () => {
  it('trigger button uses translated label', () => {
    render(<SubdomainLanguageSelector languages={languages} />);
    expect(screen.getByRole('button', { name: 'Choisir une langue' })).toBeInTheDocument();
  });

  it('prop overrides trigger label translation', () => {
    render(
      <SubdomainLanguageSelector languages={languages} triggerLabel="Select language" />
    );
    expect(screen.getByRole('button', { name: 'Select language' })).toBeInTheDocument();
  });
});
