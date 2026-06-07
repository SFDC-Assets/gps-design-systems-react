/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { GovBanner } from '../GovBanner';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  govBanner: {
    officialSite: 'Un site officiel du gouvernement des États-Unis',
    officialSiteMil: 'Un site officiel de l\'armée américaine',
    officialSiteCustom: 'Un site officiel de {{agency}}',
    howYouKnow: 'Voici comment vous pouvez le savoir',
    dotGovHeading: 'Les sites officiels utilisent .{{tld}}',
    dotGovBody: 'Un domaine .gov appartient à une organisation gouvernementale officielle.',
    httpsHeading: 'Les sites sécurisés utilisent HTTPS',
    httpsBody: 'Un cadenas indique que vous êtes connecté en toute sécurité.',
  },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

describe('GovBanner — i18n', () => {
  it('official site text uses translated string', () => {
    render(<GovBanner />);
    expect(screen.getByText(/Un site officiel du gouvernement/)).toBeInTheDocument();
  });

  it('agency name is interpolated into custom official site text', () => {
    render(<GovBanner agencyType="state" agencyName="la NASA" />);
    expect(screen.getByText(/Un site officiel de la NASA/)).toBeInTheDocument();
  });

  it('how-you-know button uses translated string', () => {
    render(<GovBanner />);
    expect(screen.getByText('Voici comment vous pouvez le savoir')).toBeInTheDocument();
  });
});
