/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render } from '@testing-library/react';
import { Collection } from '../Collection';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  collection: { moreInfo: "Plus d'informations", topics: 'Sujets' },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

const items = [
  {
    title: 'Article',
    author: 'Alice',
    tags: [{ label: 'Tech' }],
  },
];

describe('Collection — i18n', () => {
  it('meta list aria-label uses translated string', () => {
    const { container } = render(<Collection items={items} />);
    const metaList = container.querySelector('.usa-collection__meta[aria-label]');
    // Author/date list gets the moreInfo label
    const lists = container.querySelectorAll('.usa-collection__meta[aria-label]');
    const moreInfoList = Array.from(lists).find(
      (el) => el.getAttribute('aria-label') === "Plus d'informations"
    );
    expect(moreInfoList).toBeTruthy();
  });

  it('tags list aria-label uses translated string', () => {
    const { container } = render(<Collection items={items} />);
    const lists = container.querySelectorAll('.usa-collection__meta[aria-label]');
    const topicsList = Array.from(lists).find(
      (el) => el.getAttribute('aria-label') === 'Sujets'
    );
    expect(topicsList).toBeTruthy();
  });
});
