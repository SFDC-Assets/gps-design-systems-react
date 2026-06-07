/// <reference types="@testing-library/jest-dom" />
import React, { useState } from 'react';
import { render, fireEvent } from '@testing-library/react';
import { CharacterCount } from '../CharacterCount';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  characterCount: {
    allowed: "Vous pouvez saisir jusqu'à {{count}} caractères",
    over: '{{count}} caractères en trop',
    remaining_one: '{{count}} caractère restant',
    remaining_other: '{{count}} caractères restants',
    zero: '0 caractères restants',
  },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

function srStatus(container: HTMLElement) {
  return container.querySelector('.usa-character-count__message--sr-only');
}

// CharacterCount is a controlled component; needs a wrapper to update value prop.
function Controlled({ maxLength, initial = '' }: { maxLength: number; initial?: string }) {
  const [value, setValue] = useState(initial);
  return (
    <CharacterCount
      id="cc"
      maxLength={maxLength}
      label="Message"
      value={value}
      onChange={setValue}
    />
  );
}

function typeInto(container: HTMLElement, value: string) {
  fireEvent.change(container.querySelector('textarea, input') as Element, {
    target: { value },
  });
}

describe('CharacterCount — i18n', () => {
  it('shows translated allowed count on initial render', () => {
    const { container } = render(<Controlled maxLength={100} />);
    expect(srStatus(container)?.textContent).toMatch(/Vous pouvez saisir/);
  });

  it('shows translated singular remaining after typing', () => {
    const { container } = render(<Controlled maxLength={10} />);
    typeInto(container, 'aaaaaaaaa');
    expect(srStatus(container)?.textContent).toBe('1 caractère restant');
  });

  it('shows translated plural remaining after typing', () => {
    const { container } = render(<Controlled maxLength={10} />);
    typeInto(container, 'aa');
    expect(srStatus(container)?.textContent).toBe('8 caractères restants');
  });

  it('shows translated zero remaining string', () => {
    const { container } = render(<Controlled maxLength={3} />);
    typeInto(container, 'aaa');
    expect(srStatus(container)?.textContent).toBe('0 caractères restants');
  });

  it('shows translated over-limit string', () => {
    const { container } = render(<Controlled maxLength={3} />);
    typeInto(container, 'aaaaa');
    expect(srStatus(container)?.textContent).toBe('2 caractères en trop');
  });
});
