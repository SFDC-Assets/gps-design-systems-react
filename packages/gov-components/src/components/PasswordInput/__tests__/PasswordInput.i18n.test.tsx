/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { PasswordInput } from '../PasswordInput';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  passwordInput: {
    show: 'Afficher',
    hide: 'Masquer',
    showAriaLabel: 'Afficher le mot de passe',
    hideAriaLabel: 'Masquer le mot de passe',
    visible: 'Le mot de passe est visible',
  },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

describe('PasswordInput — i18n', () => {
  it('toggle button text uses translated show string', () => {
    render(<PasswordInput label="Mot de passe" />);
    expect(screen.getByRole('button', { name: /Afficher le mot de passe/i })).toBeInTheDocument();
  });

  it('toggle button uses translated show string', () => {
    render(<PasswordInput label="Mot de passe" />);
    expect(screen.getByRole('button')).toHaveTextContent('Afficher');
  });
});
