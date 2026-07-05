/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Pagination } from '../Pagination';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('Pagination', () => {
  it('renders without crashing', () => {
    renderWithProvider(<Pagination />);
    expect(document.querySelector('.usa-pagination')).toBeInTheDocument();
  });

  it('has the usa-pagination class', () => {
    renderWithProvider(<Pagination totalPages={5} />);
    expect(document.querySelector('.usa-pagination')).toBeInTheDocument();
  });

  it('renders page number buttons', () => {
    renderWithProvider(<Pagination totalPages={3} currentPage={1} />);
    expect(screen.getByLabelText('Page 1')).toBeInTheDocument();
    expect(screen.getByLabelText('Page 3')).toBeInTheDocument();
  });

  it('marks current page with aria-current=page', () => {
    renderWithProvider(<Pagination totalPages={5} currentPage={2} />);
    expect(screen.getByLabelText('Page 2')).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('does not show Previous link on page 1', () => {
    renderWithProvider(<Pagination totalPages={5} currentPage={1} />);
    expect(screen.queryByLabelText('Previous')).not.toBeInTheDocument();
  });

  it('shows Previous link when not on page 1', () => {
    renderWithProvider(<Pagination totalPages={5} currentPage={3} />);
    expect(screen.getByLabelText('Previous')).toBeInTheDocument();
  });

  it('does not show Next link on last page', () => {
    renderWithProvider(<Pagination totalPages={5} currentPage={5} />);
    expect(screen.queryByLabelText('Next')).not.toBeInTheDocument();
  });

  it('shows Next link when not on last page', () => {
    renderWithProvider(<Pagination totalPages={5} currentPage={3} />);
    expect(screen.getByLabelText('Next')).toBeInTheDocument();
  });

  it('calls onPageChange with next page when Next is clicked', () => {
    const onPageChange = vi.fn();
    renderWithProvider(
      <Pagination totalPages={5} currentPage={2} onPageChange={onPageChange} />
    );
    fireEvent.click(screen.getByLabelText('Next'));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('calls onPageChange with previous page when Previous is clicked', () => {
    const onPageChange = vi.fn();
    renderWithProvider(
      <Pagination totalPages={5} currentPage={3} onPageChange={onPageChange} />
    );
    fireEvent.click(screen.getByLabelText('Previous'));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('calls onPageChange when a page number is clicked', () => {
    const onPageChange = vi.fn();
    renderWithProvider(
      <Pagination totalPages={5} currentPage={1} onPageChange={onPageChange} />
    );
    fireEvent.click(screen.getByLabelText('Page 3'));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('always shows Next when unbounded=true', () => {
    renderWithProvider(<Pagination totalPages={1} currentPage={1} unbounded />);
    expect(screen.getByLabelText('Next')).toBeInTheDocument();
  });

  // ── createPageUrl ─────────────────────────────────────────────────────────

  it('page links default to href="#" without createPageUrl', () => {
    renderWithProvider(<Pagination totalPages={3} currentPage={2} />);
    expect(screen.getByLabelText('Page 1')).toHaveAttribute('href', '#');
  });

  it('page links use createPageUrl when provided', () => {
    renderWithProvider(
      <Pagination
        totalPages={3}
        currentPage={2}
        createPageUrl={(p) => `/items?page=${p}`}
      />
    );
    expect(screen.getByLabelText('Page 1')).toHaveAttribute('href', '/items?page=1');
    expect(screen.getByLabelText('Page 3')).toHaveAttribute('href', '/items?page=3');
  });

  it('Previous link uses createPageUrl', () => {
    renderWithProvider(
      <Pagination
        totalPages={5}
        currentPage={3}
        createPageUrl={(p) => `/items?page=${p}`}
      />
    );
    expect(screen.getByLabelText('Previous')).toHaveAttribute('href', '/items?page=2');
  });

  it('Next link uses createPageUrl', () => {
    renderWithProvider(
      <Pagination
        totalPages={5}
        currentPage={3}
        createPageUrl={(p) => `/items?page=${p}`}
      />
    );
    expect(screen.getByLabelText('Next')).toHaveAttribute('href', '/items?page=4');
  });

  it('onPageChange still fires when createPageUrl is provided', () => {
    const onPageChange = vi.fn();
    renderWithProvider(
      <Pagination
        totalPages={5}
        currentPage={2}
        createPageUrl={(p) => `/items?page=${p}`}
        onPageChange={onPageChange}
      />
    );
    fireEvent.click(screen.getByLabelText('Page 4'));
    expect(onPageChange).toHaveBeenCalledWith(4);
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <Pagination totalPages={5} currentPage={3} onPageChange={() => {}} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── [SC-1.1.1] SVG arrow icons must not have role="img" ──────────────────
  // The parent prev/next links already have aria-label for their accessible name.
  // Decorative SVGs inside labelled controls must only use aria-hidden="true".

  it('[SC-1.1.1] previous-page SVG does not carry role="img"', () => {
    renderWithProvider(<Pagination totalPages={5} currentPage={3} onPageChange={() => {}} />);
    const prevSvg = document.querySelector('.usa-pagination__previous-page svg');
    expect(prevSvg).not.toHaveAttribute('role', 'img');
  });

  it('[SC-1.1.1] next-page SVG does not carry role="img"', () => {
    renderWithProvider(<Pagination totalPages={5} currentPage={3} onPageChange={() => {}} />);
    const nextSvg = document.querySelector('.usa-pagination__next-page svg');
    expect(nextSvg).not.toHaveAttribute('role', 'img');
  });
});
