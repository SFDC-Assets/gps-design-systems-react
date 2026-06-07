/// <reference types="@testing-library/jest-dom" />
import React, { useRef } from 'react';
import { render, screen, act } from '@testing-library/react';
import { Select, type SelectHandle } from '../Select';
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
  const ref = useRef<SelectHandle>(null);
  return (
    <>
      <Select
        ref={ref}
        label="Choisir"
        options={[
          { value: '', label: '-- Sélectionner --' },
          { value: 'a', label: 'Alpha' },
        ]}
        required
      />
      <button onClick={() => ref.current?.reportValidity()}>Valider</button>
    </>
  );
}

describe('Select — i18n', () => {
  it('validation.required uses translated string', async () => {
    render(<Wrapper />);
    await act(async () => screen.getByRole('button').click());
    expect(screen.getByRole('alert')).toHaveTextContent('Ce champ est obligatoire.');
  });
});
