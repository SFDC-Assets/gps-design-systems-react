/// <reference types="@testing-library/jest-dom" />
import React, { useRef } from 'react';
import { render, screen, act } from '@testing-library/react';
import { ComboBox, type ComboBoxHandle } from '../ComboBox';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  validation: { required: 'Ce champ est obligatoire.' },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

const opts = [{ value: 'a', label: 'Alpha' }];

function Wrapper() {
  const ref = useRef<ComboBoxHandle>(null);
  return (
    <>
      <ComboBox ref={ref} label="Choisir" options={opts} required />
      <button onClick={() => ref.current?.reportValidity()}>Valider</button>
    </>
  );
}

describe('ComboBox — i18n', () => {
  it('validation.required uses translated string', async () => {
    render(<Wrapper />);
    await act(async () =>
      screen.getByRole('button', { name: 'Valider' }).click()
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Ce champ est obligatoire.');
  });
});
