/// <reference types="@testing-library/jest-dom" />
import React, { useRef } from 'react';
import { render, screen, act } from '@testing-library/react';
import { PasswordToggle, type PasswordToggleHandle } from '../PasswordToggle';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  validation: { required: 'Ce champ est obligatoire.' },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

function Wrapper() {
  const ref = useRef<PasswordToggleHandle>(null);
  return (
    <>
      <PasswordToggle ref={ref} id="pw" label="Mot de passe" required />
      <button onClick={() => ref.current?.reportValidity()}>Valider</button>
    </>
  );
}

describe('PasswordToggle — i18n', () => {
  it('validation.required uses translated string', async () => {
    render(<Wrapper />);
    await act(async () =>
      screen.getByRole('button', { name: 'Valider' }).click()
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Ce champ est obligatoire.');
  });
});
