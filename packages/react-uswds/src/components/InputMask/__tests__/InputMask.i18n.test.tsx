/// <reference types="@testing-library/jest-dom" />
import React, { useRef } from 'react';
import { render, screen, act } from '@testing-library/react';
import { InputMask, type InputMaskHandle } from '../InputMask';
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
  const ref = useRef<InputMaskHandle>(null);
  return (
    <>
      <InputMask ref={ref} id="f" label="Téléphone" mask="___-___-____" required />
      <button onClick={() => ref.current?.reportValidity()}>Valider</button>
    </>
  );
}

describe('InputMask — i18n', () => {
  it('validation.required uses translated string', async () => {
    render(<Wrapper />);
    await act(async () => screen.getByRole('button').click());
    expect(screen.getByRole('alert')).toHaveTextContent('Ce champ est obligatoire.');
  });
});
