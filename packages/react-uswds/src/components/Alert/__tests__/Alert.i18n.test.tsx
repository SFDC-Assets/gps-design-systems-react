/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Alert } from '../Alert';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  alert: { closeAriaLabel: 'Fermer cette alerte' },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

describe('Alert — i18n', () => {
  it('close button aria-label uses translated string', () => {
    render(<Alert type="info" allowClose>Message</Alert>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Fermer cette alerte');
  });

  it('prop overrides translation', () => {
    render(
      <Alert type="info" allowClose closeAriaLabel="Custom close">
        Message
      </Alert>
    );
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Custom close');
  });
});
