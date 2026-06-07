/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { IntakeFlyout } from '../IntakeFlyout';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  intakeFlyout: {
    closeAriaLabel: 'Fermer le panneau',
    headingContact: 'Nouveau contact',
    headingAccount: 'Nouveau compte',
    firstNameLabel: 'Prénom',
    lastNameLabel: 'Nom de famille',
    emailLabel: 'Adresse e-mail',
    addressLabel: 'Adresse postale',
    firstNameRequired: 'Le prénom est obligatoire',
    lastNameRequired: 'Le nom de famille est obligatoire',
    emailRequired: "L'adresse e-mail est obligatoire",
    back: 'Retour',
    next: 'Suivant',
    submit: 'Soumettre',
    submitting: 'Envoi en cours…',
  },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

const noop = () => Promise.resolve();

describe('IntakeFlyout — i18n', () => {
  it('close button uses translated aria-label', () => {
    render(<IntakeFlyout open mode="contact" onClose={() => {}} onSubmit={noop} />);
    expect(screen.getByRole('button', { name: 'Fermer le panneau' })).toBeInTheDocument();
  });

  it('heading uses translated contact string', () => {
    render(<IntakeFlyout open mode="contact" onClose={() => {}} onSubmit={noop} />);
    expect(screen.getByRole('heading', { name: 'Nouveau contact' })).toBeInTheDocument();
  });

  it('form labels use translated strings on step 1', () => {
    render(<IntakeFlyout open mode="contact" onClose={() => {}} onSubmit={noop} />);
    expect(screen.getByText('Prénom')).toBeInTheDocument();
    expect(screen.getByText('Nom de famille')).toBeInTheDocument();
    expect(screen.getByText('Adresse e-mail')).toBeInTheDocument();
  });

  it('next button uses translated string', () => {
    render(<IntakeFlyout open mode="contact" onClose={() => {}} onSubmit={noop} />);
    expect(screen.getByRole('button', { name: 'Suivant' })).toBeInTheDocument();
  });

  it('submit button uses translated string on step 2', () => {
    render(<IntakeFlyout open mode="contact" onClose={() => {}} onSubmit={noop} />);
    // Fill required step-1 fields so validation passes
    fireEvent.change(screen.getByLabelText(/Prénom/), { target: { value: 'Alice' } });
    fireEvent.change(screen.getByLabelText(/Nom de famille/), { target: { value: 'Dupont' } });
    fireEvent.change(screen.getByLabelText(/Adresse e-mail/), { target: { value: 'alice@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Suivant' }));
    expect(screen.getByRole('button', { name: 'Soumettre' })).toBeInTheDocument();
  });
});
