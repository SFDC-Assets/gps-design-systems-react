/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { PrefillNotice } from '../PrefillNotice';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  prefillNotice: {
    body: 'Nous avons prérempli certaines informations depuis {{source}}',
    includesFields: ', notamment {{fields}}',
    updateLink: 'Mettre à jour {{source}}',
    opensInNewTab: '(ouvre dans un nouvel onglet)',
  },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

describe('PrefillNotice — i18n', () => {
  it('body uses translated string with source interpolation', () => {
    render(<PrefillNotice sourceLabel="votre profil" updateHref="/profile" />);
    expect(
      screen.getByText(/Nous avons prérempli certaines informations depuis votre profil/)
    ).toBeInTheDocument();
  });

  it('update link uses translated string with source interpolation', () => {
    render(<PrefillNotice sourceLabel="votre profil" updateHref="/profile" />);
    expect(screen.getByRole('link', { name: /Mettre à jour votre profil/ })).toBeInTheDocument();
  });

  it('prop overrides update link label', () => {
    render(
      <PrefillNotice sourceLabel="votre profil" updateHref="/profile" updateLabel="Éditer" />
    );
    expect(screen.getByRole('link', { name: 'Éditer' })).toBeInTheDocument();
  });
});
