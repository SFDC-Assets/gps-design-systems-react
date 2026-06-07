/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { LanguageSelector } from '../LanguageSelector';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  languageSelector: { ariaLabel: 'Sélecteur de langue' },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

const langs = [
  { label: 'English', href: '/en', code: 'en' },
  { label: 'Español', href: '/es', code: 'es' },
];

describe('LanguageSelector — i18n', () => {
  it('nav landmark uses translated aria-label', () => {
    render(<LanguageSelector languages={langs} />);
    expect(screen.getByRole('navigation', { name: 'Sélecteur de langue' })).toBeInTheDocument();
  });

  it('prop overrides translation', () => {
    render(<LanguageSelector languages={langs} ariaLabel="Choose language" />);
    expect(screen.getByRole('navigation', { name: 'Choose language' })).toBeInTheDocument();
  });
});
