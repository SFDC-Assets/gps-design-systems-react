/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render } from '@testing-library/react';
import { Pagination } from '../Pagination';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  pagination: { ellipsisAriaLabel: 'ellipse indiquant les pages non visibles' },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

describe('Pagination — i18n', () => {
  it('overflow item has translated aria-label', () => {
    const { container } = render(
      <Pagination totalPages={10} currentPage={5} onPageChange={() => {}} />
    );
    const overflowItems = container.querySelectorAll(
      '.usa-pagination__overflow[aria-label]'
    );
    const translated = Array.from(overflowItems).find(
      (el) => el.getAttribute('aria-label') === 'ellipse indiquant les pages non visibles'
    );
    expect(translated).toBeTruthy();
  });
});
