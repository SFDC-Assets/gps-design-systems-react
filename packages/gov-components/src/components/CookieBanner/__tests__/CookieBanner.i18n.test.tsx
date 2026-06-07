/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { CookieBanner } from '../CookieBanner';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  cookieBanner: {
    heading: 'Ce site utilise des cookies',
    body: 'Nous utilisons des cookies pour améliorer votre expérience.',
    privacyPolicy: 'Politique de confidentialité',
    acceptAll: 'Accepter tout',
    rejectAll: 'Refuser tout',
    manageCookies: 'Gérer les cookies',
    manageHeading: 'Gérer vos préférences de cookies',
    saveSettings: 'Enregistrer les paramètres',
    back: 'Retour',
    required: 'Obligatoire',
  },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

describe('CookieBanner — i18n', () => {
  it('heading uses translated string', () => {
    render(<CookieBanner privacyPolicyHref="/privacy" onAcceptAll={() => {}} onRejectAll={() => {}} />);
    expect(screen.getByText('Ce site utilise des cookies')).toBeInTheDocument();
  });

  it('accept button uses translated string', () => {
    render(<CookieBanner privacyPolicyHref="/privacy" onAcceptAll={() => {}} onRejectAll={() => {}} />);
    expect(screen.getByRole('button', { name: 'Accepter tout' })).toBeInTheDocument();
  });

  it('reject button uses translated string', () => {
    render(<CookieBanner privacyPolicyHref="/privacy" onAcceptAll={() => {}} onRejectAll={() => {}} />);
    expect(screen.getByRole('button', { name: 'Refuser tout' })).toBeInTheDocument();
  });

  it('prop overrides heading translation', () => {
    render(
      <CookieBanner
        heading="Custom heading"
        privacyPolicyHref="/privacy"
        onAcceptAll={() => {}}
        onRejectAll={() => {}}
      />
    );
    expect(screen.getByText('Custom heading')).toBeInTheDocument();
  });
});
