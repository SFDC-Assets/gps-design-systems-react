/// <reference types="@testing-library/jest-dom" />
import React, { useRef } from 'react';
import { render, screen, act } from '@testing-library/react';
import { FileInput, type FileInputHandle } from '../FileInput';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  validation: { required: 'Ce champ est obligatoire.' },
  fileInput: {
    dragText: 'Déposer le fichier ici ou ',
    chooseText: 'choisir dans le dossier',
  },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

function Wrapper() {
  const ref = useRef<FileInputHandle>(null);
  return (
    <>
      <FileInput ref={ref} label="Téléverser" required />
      <button onClick={() => ref.current?.reportValidity()}>Valider</button>
    </>
  );
}

describe('FileInput — i18n', () => {
  it('drag text uses translated string', () => {
    const { container } = render(<FileInput label="Téléverser" />);
    const dragSpan = container.querySelector('.usa-file-input__drag-text');
    expect(dragSpan?.textContent).toContain('Déposer le fichier ici ou');
    const chooseSpan = container.querySelector('.usa-file-input__choose');
    expect(chooseSpan?.textContent).toBe('choisir dans le dossier');
  });

  it('validation.required uses translated string', async () => {
    render(<Wrapper />);
    await act(async () => screen.getByRole('button').click());
    expect(screen.getByRole('alert')).toHaveTextContent('Ce champ est obligatoire.');
  });
});
