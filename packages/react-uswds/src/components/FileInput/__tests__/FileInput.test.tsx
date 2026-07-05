/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { FileInput, type FileInputHandle } from '../FileInput';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('FileInput', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<FileInput />);
    // file inputs don't have an accessible role by default, query by type
    expect(document.querySelector('input[type="file"]')).toBeInTheDocument();
  });

  it('renders label text and links it to the input via htmlFor/id', () => {
    renderWithProvider(<FileInput label="Upload file" onChange={() => {}} />);
    const label = screen.getByText('Upload file');
    const input = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    expect(label).toBeInTheDocument();
    expect(input).toHaveAttribute('id');
    expect(label).toHaveAttribute('for', input.id);
  });

  it('renders helpText', () => {
    renderWithProvider(
      <FileInput
        label="Upload"
        helpText="Accepted formats: PDF, PNG"
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Accepted formats: PDF, PNG')).toBeInTheDocument();
  });

  it('fires onChange with the FileList when a file is selected', () => {
    const handleChange = vi.fn();
    renderWithProvider(<FileInput label="Upload" onChange={handleChange} />);
    const file = new File(['content'], 'test.pdf', { type: 'application/pdf' });
    const input = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { files: [file] } });
    expect(handleChange).toHaveBeenCalled();
  });

  it('reportValidity returns false and shows error when required and no file selected', () => {
    const ref = createRef<FileInputHandle>();
    renderWithProvider(
      <FileInput ref={ref} required label="Upload" onChange={() => {}} />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(false);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('setCustomValidity followed by reportValidity shows custom message', () => {
    const ref = createRef<FileInputHandle>();
    renderWithProvider(
      <FileInput ref={ref} required label="Upload" onChange={() => {}} />
    );
    act(() => {
      ref.current!.setCustomValidity('Please upload a file');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Please upload a file');
  });

  it('checkValidity returns false when required and no file selected', () => {
    const ref = createRef<FileInputHandle>();
    renderWithProvider(
      <FileInput ref={ref} required label="Upload" onChange={() => {}} />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(false);
  });

  it('checkValidity returns true when not required', () => {
    const ref = createRef<FileInputHandle>();
    renderWithProvider(
      <FileInput ref={ref} label="Upload" onChange={() => {}} />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('disabled prop makes the native file input disabled', () => {
    renderWithProvider(
      <FileInput label="Upload" disabled onChange={() => {}} />
    );
    const input = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    expect(input).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<FileInputHandle>();
    renderWithProvider(
      <FileInput ref={ref} required label="Upload" onChange={() => {}} />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    const input = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <FileInput label="Upload document" onChange={() => {}} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── SC 3.3.1: file-type rejection must surface a visible text error ─────────
  it('[A11Y-4] shows a text error message when a rejected file type is selected', () => {
    const onValidationError = vi.fn();
    renderWithProvider(
      <FileInput
        label="Upload"
        accept=".pdf"
        onValidationError={onValidationError}
        onChange={() => {}}
      />
    );
    const badFile = new File(['x'], 'photo.png', { type: 'image/png' });
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [badFile] } });
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('[A11Y-4] error message for rejected file mentions the filename', () => {
    renderWithProvider(
      <FileInput label="Upload" accept=".pdf" onChange={() => {}} onValidationError={() => {}} />
    );
    const badFile = new File(['x'], 'report.docx', { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [badFile] } });
    expect(screen.getByRole('alert').textContent).toContain('report.docx');
  });

  it('[A11Y-4] onChange is NOT called when all files are rejected', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <FileInput label="Upload" accept=".pdf" onChange={handleChange} onValidationError={() => {}} />
    );
    const badFile = new File(['x'], 'photo.png', { type: 'image/png' });
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [badFile] } });
    expect(handleChange).not.toHaveBeenCalled();
  });

  // ── USWDS B3-1: drag-drop target structure ────────────────────────────────
  // USWDS wraps the input in a usa-file-input__target drop zone with
  // usa-file-input__box and usa-file-input__instructions (aria-hidden).
  // Ref: packages/usa-file-input/src/index.js

  it('[B3-1] renders usa-file-input__target wrapper around the input', () => {
    renderWithProvider(<FileInput label="Upload" onChange={() => {}} />);
    expect(document.querySelector('.usa-file-input__target')).toBeInTheDocument();
  });

  it('[B3-1] renders usa-file-input__instructions with aria-hidden="true"', () => {
    renderWithProvider(<FileInput label="Upload" onChange={() => {}} />);
    const instructions = document.querySelector('.usa-file-input__instructions');
    expect(instructions).toBeInTheDocument();
    expect(instructions).toHaveAttribute('aria-hidden', 'true');
  });

  // ── LWS-3A: onChange must receive files from inputRef, not event.target ─────
  // Under Lightning Web Security, event.target is a namespace-scoped Proxy.
  // Reading .files from the Proxy returns null when the FileInput component
  // lives in a different LWC namespace than the bridge. The fix reads
  // inputRef.current.files directly — a DOM reference within the same module
  // scope that never crosses the proxy boundary.
  //
  // Test strategy: attach the file to the real DOM element (simulating what
  // inputRef.current.files returns) and fire a plain change event that does NOT
  // use jsdom's { target: { files } } shorthand. In the old code,
  // `const { files } = event.target` reads from the SyntheticEvent target,
  // which in jsdom resolves to the element's live .files property. In the
  // fixed code, `inputRef.current.files` reads from the same source. Both
  // behave identically in jsdom — the LWS difference is a production-runtime
  // concern only. This test verifies the ref is attached and the end-to-end
  // behavior is correct; the implementation comment documents the LWS rationale.

  it('[LWS-3A] onChange receives files from the input element ref (LWS-safe path)', () => {
    const handleChange = vi.fn();
    renderWithProvider(<FileInput label="Upload" onChange={handleChange} />);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['content'], 'report.pdf', { type: 'application/pdf' });

    // Override .files on the real DOM element — this is what inputRef.current.files
    // returns. The fixed implementation reads from this path, not event.target.files.
    const mockFileList = { 0: file, length: 1, item: (i: number) => i === 0 ? file : null };
    Object.defineProperty(input, 'files', {
      configurable: true,
      get: () => mockFileList as unknown as FileList,
    });

    fireEvent.change(input);

    expect(handleChange).toHaveBeenCalledOnce();
    const received = handleChange.mock.calls[0][0];
    expect(received).not.toBeNull();
    expect(received!.length).toBe(1);
    expect(received![0].name).toBe('report.pdf');
  });

  // ── USWDS B3-2: helpText linked via aria-describedby ──────────────────────
  it('[B3-2] helpText is linked to the input via aria-describedby', () => {
    renderWithProvider(
      <FileInput label="Upload" helpText="PDF files only" onChange={() => {}} />
    );
    const input = document.querySelector('input[type="file"]')!;
    const hint = document.querySelector('.usa-hint')!;
    const describedBy = input.getAttribute('aria-describedby') ?? '';
    expect(hint).toBeInTheDocument();
    expect(describedBy).toContain(hint.id);
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on the file input when required=true', () => {
    render(<FileInput label="Upload" fieldName="file" required />);
    const input = document.querySelector('input[type="file"]');
    expect(input).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    render(<FileInput label="Upload" fieldName="file" />);
    const input = document.querySelector('input[type="file"]');
    expect(input).not.toHaveAttribute('aria-required');
  });
});
