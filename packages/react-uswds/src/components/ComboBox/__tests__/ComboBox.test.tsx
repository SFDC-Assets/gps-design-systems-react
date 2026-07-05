/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { ComboBox, type ComboBoxHandle } from '../ComboBox';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

const OPTIONS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'apricot', label: 'Apricot' },
];

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('ComboBox', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<ComboBox />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it("renders controlled value's label in the input", () => {
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value="banana"
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('combobox')).toHaveValue('Banana');
  });

  it('renders label text and links it to the combobox input via htmlFor/id', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const label = screen.getByText('Fruit');
    const input = screen.getByRole('combobox');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', input.id);
  });

  it('renders helpText and sets aria-describedby on the combobox', () => {
    renderWithProvider(
      <ComboBox
        label="Fruit"
        helpText="Choose a fruit"
        options={OPTIONS}
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Choose a fruit')).toBeInTheDocument();
    const input = screen.getByRole('combobox');
    const hint = screen.getByText('Choose a fruit');
    expect(input).toHaveAttribute('aria-describedby');
    expect(input.getAttribute('aria-describedby')).toContain(hint.id);
  });

  it('options list is hidden by default and visible when open', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const list = screen.getByRole('listbox', { hidden: true });
    expect(list).toHaveAttribute('hidden');
    fireEvent.click(screen.getByRole('combobox'));
    expect(list).not.toHaveAttribute('hidden');
  });

  it('typing filters the options list', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input);
    fireEvent.change(input, { target: { value: 'ap' } });
    // "Apple" and "Apricot" start with "ap", "Banana" and "Cherry" don't
    expect(screen.getByRole('option', { name: 'Apple' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Apricot' })).toBeInTheDocument();
    expect(
      screen.queryByRole('option', { name: 'Banana' })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('option', { name: 'Cherry' })
    ).not.toBeInTheDocument();
  });

  it('selecting an option fires onChange with the value', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={handleChange}
      />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input);
    fireEvent.click(screen.getByRole('option', { name: 'Cherry' }));
    expect(handleChange).toHaveBeenCalledWith('cherry', 'Cherry');
  });

  it('ArrowDown opens the list and highlights the first option', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const input = screen.getByRole('combobox');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    // List should be open and first option highlighted
    const firstOption = screen.getByRole('option', { name: 'Apple' });
    expect(firstOption).toBeInTheDocument();
    expect(firstOption).toHaveClass('usa-combo-box__list-option--focused');
  });

  it('reportValidity returns false and shows error when required and empty', () => {
    const ref = createRef<ComboBoxHandle>();
    renderWithProvider(
      <ComboBox
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(false);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('reportValidity returns true when required and value present', () => {
    const ref = createRef<ComboBoxHandle>();
    renderWithProvider(
      <ComboBox
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
        value="apple"
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(true);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('setCustomValidity followed by reportValidity shows custom message', () => {
    const ref = createRef<ComboBoxHandle>();
    renderWithProvider(
      <ComboBox
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Please select a fruit');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please select a fruit'
    );
  });

  it('checkValidity returns false when required and empty', () => {
    const ref = createRef<ComboBoxHandle>();
    renderWithProvider(
      <ComboBox
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(false);
  });

  it('checkValidity returns true when required and value present', () => {
    const ref = createRef<ComboBoxHandle>();
    renderWithProvider(
      <ComboBox
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
        value="apple"
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('disabled prop makes the combobox input disabled', () => {
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        disabled
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<ComboBoxHandle>();
    renderWithProvider(
      <ComboBox
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('combobox')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value="apple"
        onChange={() => {}}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('options list is accessible via role=listbox when open', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('ArrowUp moves focus toward the first option when list is open', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const input = screen.getByRole('combobox');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'ArrowUp' });
    const firstOption = screen.getByRole('option', { name: 'Apple' });
    expect(firstOption).toHaveClass('usa-combo-box__list-option--focused');
  });

  it('Enter selects the focused option and fires onChange', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={handleChange}
      />
    );
    const input = screen.getByRole('combobox');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(handleChange).toHaveBeenCalledWith('apple', 'Apple');
  });

  it('Escape closes the list without selecting', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={handleChange}
      />
    );
    const input = screen.getByRole('combobox');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('Tab closes the list', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input);
    expect(input).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(input, { key: 'Tab' });
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  // ── Blur / mousedown sequencing (LWS B3 regression guard) ───────────────────
  // These tests protect the isSelectingRef fix that replaced relatedTarget.closest().
  // The old approach broke under LWS proxy membranes; the new approach is
  // membrane-safe: mousedown sets isSelectingRef=true, blur checks it first.

  it('clicking an option fires onChange without closing the list prematurely via blur', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={handleChange}
      />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input); // open list
    const option = screen.getByRole('option', { name: 'Banana' });
    // Simulate the mousedown → blur → click sequence a real pointer produces.
    fireEvent.mouseDown(option);
    fireEvent.blur(input);
    fireEvent.click(option);
    expect(handleChange).toHaveBeenCalledWith('banana', 'Banana');
  });

  it('blur without a preceding option mousedown closes the list and calls onBlur', () => {
    const handleBlur = vi.fn();
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={() => {}}
        onBlur={handleBlur}
      />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input); // open list
    expect(input).toHaveAttribute('aria-expanded', 'true');
    // Blur to somewhere unrelated — no preceding mousedown on an option.
    fireEvent.blur(input);
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(handleBlur).toHaveBeenCalledTimes(1);
  });

  // ── A11Y-2D: touch / pointer events must work as well as mouse events ────────
  // On iOS Safari and Android Chrome, touchstart fires before blur but the
  // synthesized mousedown fires AFTER blur. The isSelectingRef guard set in
  // onMouseDown therefore never fires before the blur handler on mobile touch.
  // The fix: replace onMouseDown with onPointerDown on options and the toggle
  // button. pointerdown fires before blur on all pointer types (mouse, touch,
  // stylus) per the Pointer Events spec.

  it('[A11Y-2D] option selection works when pointerdown fires before blur (touch simulation)', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={handleChange} />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input); // open list
    const option = screen.getByRole('option', { name: 'Banana' });
    // Simulate touch sequence: pointerdown fires before blur
    fireEvent.pointerDown(option);
    fireEvent.blur(input);
    fireEvent.click(option);
    expect(handleChange).toHaveBeenCalledWith('banana', 'Banana');
  });

  it('[A11Y-2D] blur without preceding pointerdown still closes the list', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input);
    expect(input).toHaveAttribute('aria-expanded', 'true');
    // No pointerdown — plain blur (tab away)
    fireEvent.blur(input);
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('[A11Y-2D] toggle button pointerdown keeps list open when followed by blur', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input); // open
    const toggleBtn = document.querySelector('.usa-combo-box__toggle-list')!;
    fireEvent.pointerDown(toggleBtn);
    fireEvent.blur(input);
    // Toggle button's pointerdown should prevent the blur from closing the list
    // (the blur guard sees isSelectingRef=true)
    // After the pointerdown+blur, the toggle click closes it — but blur alone
    // must not have fired closeList prematurely
    // The list remains open until the click fires:
    expect(input).toHaveAttribute('aria-expanded', 'true');
  });

  it('clicking the clear button calls onChange with empty string and hides the clear button', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value="apple"
        onChange={handleChange}
      />
    );
    const clearButton = screen.getByRole('button', { name: 'Clear selection' });
    fireEvent.click(clearButton);
    expect(handleChange).toHaveBeenCalledWith('', '');
  });

  // ── [FRAC-2A] Stale isSelectingRef skips onBlur after mouse/touch selection
  // After a mouse click on an option, event.preventDefault() in pointerdown
  // stops the input from losing focus, so blur never fires — isSelectingRef
  // is set to true but never reset. The NEXT blur (e.g. user tabs away) hits
  // the early-return path and skips closeList()/onBlur().
  // Fix: reset isSelectingRef in handleOptionClick after selectByIndex.

  it('[FRAC-2A] onBlur fires after mouse option selection followed by tab-away', () => {
    const handleBlur = vi.fn();
    const handleChange = vi.fn();
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={handleChange}
        onBlur={handleBlur}
      />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input); // open list

    const option = screen.getByRole('option', { name: 'Banana' });
    // Simulate real mouse sequence: pointerdown (preventDefault, sets ref),
    // blur does NOT fire (prevented), then click selects the option.
    fireEvent.pointerDown(option);
    // No blur here — preventDefault stopped it
    fireEvent.click(option);

    // Now tab away — blur fires. Without the fix, isSelectingRef is still
    // true and onBlur is silently skipped.
    fireEvent.blur(input);
    expect(handleBlur).toHaveBeenCalledTimes(1); // FAILS before fix
  });

  // ── [FRAC-2C] listbox hidden attribute removes element from AX tree
  // `hidden={!open}` sets display:none, which removes the element from the
  // accessibility tree. AT (JAWS+Firefox) cannot navigate options even though
  // aria-expanded=true says the list is open. The listbox must be present in
  // the AX tree — discoverable by getByRole without {hidden:true} — when open.
  // Fix: replace hidden attribute with a CSS class toggle.

  it('[FRAC-2C] listbox is accessible (in AX tree, not hidden) when open', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input);

    // getByRole without {hidden:true} only finds elements in the AX tree.
    // With hidden attribute, this throws — proving the AX tree gap.
    // After the fix (CSS class instead of hidden), this must not throw.
    expect(() => screen.getByRole('listbox')).not.toThrow(); // verifies existing pass
    const listbox = screen.getByRole('listbox');
    // Core assertion: open listbox must NOT carry the hidden attribute
    expect(listbox).not.toHaveAttribute('hidden'); // PASSES already when open; keep as regression guard
  });

  it('[FRAC-2C] listbox is removed from AX tree (hidden attribute) when closed', () => {
    renderWithProvider(
      <ComboBox label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    // When closed, listbox should not be reachable without hidden:true.
    // This existing behavior is fine — closed list need not be in AX tree.
    const list = screen.getByRole('listbox', { hidden: true });
    expect(list).toHaveAttribute('hidden');
  });

  // ── disableFiltering (P2-8) ───────────────────────────────────────────────

  it('[P2-8] disableFiltering=true shows all options regardless of input value', () => {
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={() => {}}
        disableFiltering
      />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input);
    // Type a string that would normally filter down to only 'Apple' and 'Apricot'
    fireEvent.change(input, { target: { value: 'ap' } });
    // With disableFiltering all four options should still be visible
    const items = screen.getAllByRole('option');
    expect(items).toHaveLength(OPTIONS.length);
  });

  it('[P2-8] without disableFiltering, typing filters options normally', () => {
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={() => {}}
      />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input);
    fireEvent.change(input, { target: { value: 'ap' } });
    // Default filtering: 'ap' matches 'Apple' and 'Apricot' only
    const items = screen.getAllByRole('option');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Apple');
    expect(items[1]).toHaveTextContent('Apricot');
  });

  it('[P2-8] disableFiltering=true still fires onChange on selection', () => {
    const onChange = vi.fn();
    renderWithProvider(
      <ComboBox
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={onChange}
        disableFiltering
      />
    );
    const input = screen.getByRole('combobox');
    fireEvent.click(input);
    fireEvent.change(input, { target: { value: 'xyz' } });
    const items = screen.getAllByRole('option');
    // Select first option even though input text doesn't match
    act(() => { items[0].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); });
    fireEvent.click(items[0]);
    expect(onChange).toHaveBeenCalledWith('apple', 'Apple');
  });
});
