/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { ExternalLinkModal } from '../ExternalLinkModal';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  externalLinkModal: {
    closeAriaLabel: 'Fermer',
    headingWithSite: 'Vous quittez {{siteName}}',
    headingGeneric: 'Vous quittez ce site',
    body: 'Vous êtes redirigé vers {{domain}}, un site externe.',
    goBack: 'Retour',
    visitSite: 'Visiter le site',
    visitSiteAriaLabel: 'Visiter le site : {{domain}}',
  },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

const noop = () => {};

describe('ExternalLinkModal — i18n', () => {
  it('heading with site name uses translated string with interpolation', () => {
    render(
      <ExternalLinkModal open href="https://example.com" siteName="Mon site" onConfirm={noop} onCancel={noop} />
    );
    expect(screen.getByRole('heading', { name: 'Vous quittez Mon site' })).toBeInTheDocument();
  });

  it('heading without site name uses generic translated string', () => {
    render(
      <ExternalLinkModal open href="https://example.com" onConfirm={noop} onCancel={noop} />
    );
    expect(screen.getByRole('heading', { name: 'Vous quittez ce site' })).toBeInTheDocument();
  });

  it('close button uses translated aria-label', () => {
    render(<ExternalLinkModal open href="https://example.com" onConfirm={noop} onCancel={noop} />);
    // The close button has aria-label (not visible text)
    const closeBtn = document.querySelector('button[aria-label="Fermer"]');
    expect(closeBtn).toBeTruthy();
  });

  it('go back button uses translated string', () => {
    render(<ExternalLinkModal open href="https://example.com" onConfirm={noop} onCancel={noop} />);
    expect(screen.getByRole('button', { name: 'Retour' })).toBeInTheDocument();
  });

  it('visit site button uses translated aria-label with domain interpolation', () => {
    render(<ExternalLinkModal open href="https://example.com" onConfirm={noop} onCancel={noop} />);
    expect(
      screen.getByRole('button', { name: 'Visiter le site : example.com' })
    ).toBeInTheDocument();
  });
});
