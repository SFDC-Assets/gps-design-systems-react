/**
 * AccessibilityControlPanel — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-a11y-panel root, usa-a11y-panel__group groups
 *   [A11Y]   Fieldset/legend structure; aria-pressed on toggle buttons;
 *            keyboard navigation within groups; axe zero violations
 *   [LWS]    localStorage writes are expected (LWS-005 allowed); no inline handlers
 *
 * Spec: docs/component-requirements/accessibility-control-panel.md
 *
 * HOW TO IMPLEMENT: Create AccessibilityControlPanel.tsx in this directory. The component
 * renders grouped toggle controls for text size, contrast, color scheme, and chatbot visibility.
 * Each change immediately applies data attributes to document.documentElement (when applyToRoot
 * is true), persists to localStorage, and fires onChange with the full preferences object.
 * On mount, restore stored preferences from localStorage.
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertRootClass, assertNoInlineEventHandlers, assertNoScriptInjection, LWS_RULES } from '../../__tests__/setup/test-setup';
import { AccessibilityControlPanel } from './AccessibilityControlPanel';

beforeEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
  // Reset document.documentElement attributes
  document.documentElement.removeAttribute('data-text-size');
  document.documentElement.removeAttribute('data-contrast');
  document.documentElement.removeAttribute('data-color-scheme');
  document.documentElement.removeAttribute('data-chatbot');
});

afterEach(() => {
  vi.restoreAllMocks();
});

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('AccessibilityControlPanel — USWDS class names', () => {
  test('root element has usa-a11y-panel class', () => {
    const { container } = render(<AccessibilityControlPanel />);
    assertRootClass(container, 'usa-a11y-panel');
  });

  test('each feature group has usa-a11y-panel__group class', () => {
    const { container } = render(<AccessibilityControlPanel />);
    const groups = container.querySelectorAll('.usa-a11y-panel__group');
    expect(groups.length).toBeGreaterThanOrEqual(1);
  });

  test('all four groups rendered by default', () => {
    const { container } = render(<AccessibilityControlPanel />);
    const groups = container.querySelectorAll('.usa-a11y-panel__group');
    expect(groups.length).toBe(4);
  });
});

// ─── Rendering ────────────────────────────────────────────────────────────

describe('AccessibilityControlPanel — Rendering', () => {
  test('only renders feature groups specified in features prop', () => {
    const { container } = render(
      <AccessibilityControlPanel features={['textSize', 'contrast']} />
    );
    const groups = container.querySelectorAll('.usa-a11y-panel__group');
    expect(groups.length).toBe(2);
  });

  test('text size group has Aa+, Default, and Aa- options', () => {
    render(<AccessibilityControlPanel features={['textSize']} />);
    expect(screen.getByRole('button', { name: /Aa\+/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Default/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Aa-/i })).toBeInTheDocument();
  });

  test('contrast group has Default and High Contrast options', () => {
    render(<AccessibilityControlPanel features={['contrast']} />);
    expect(screen.getByRole('button', { name: /Default/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /High Contrast/i })).toBeInTheDocument();
  });

  test('colorScheme group has Light, Dark, Auto options', () => {
    render(<AccessibilityControlPanel features={['colorScheme']} />);
    expect(screen.getByRole('button', { name: /Light/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Dark/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Auto/i })).toBeInTheDocument();
  });

  test('chatbot group has Show Chat and Hide Chat options', () => {
    render(<AccessibilityControlPanel features={['chatbot']} />);
    expect(screen.getByRole('button', { name: /Show Chat/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Hide Chat/i })).toBeInTheDocument();
  });

  test('restores preferences from localStorage on mount', () => {
    localStorage.setItem('gov-a11y-prefs', JSON.stringify({ textSize: 'increase', contrast: 'high' }));
    render(<AccessibilityControlPanel />);
    const increaseBtn = screen.getByRole('button', { name: /Aa\+/i });
    expect(increaseBtn).toHaveAttribute('aria-pressed', 'true');
    const highContrastBtn = screen.getByRole('button', { name: /High Contrast/i });
    expect(highContrastBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('restores data attributes to document root on mount', () => {
    localStorage.setItem('gov-a11y-prefs', JSON.stringify({ textSize: 'increase' }));
    render(<AccessibilityControlPanel />);
    expect(document.documentElement.getAttribute('data-text-size')).toBe('increase');
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────

describe('AccessibilityControlPanel — Interactions', () => {
  test('clicking "Aa+" applies data-text-size="increase" to document root', async () => {
    const user = userEvent.setup();
    render(<AccessibilityControlPanel />);
    await user.click(screen.getByRole('button', { name: /Aa\+/i }));
    expect(document.documentElement.getAttribute('data-text-size')).toBe('increase');
  });

  test('clicking "Default" (text size) removes data-text-size attribute', async () => {
    const user = userEvent.setup();
    document.documentElement.setAttribute('data-text-size', 'increase');
    // Render textSize group only to avoid "Default" button name conflict with contrast group
    render(<AccessibilityControlPanel features={['textSize']} />);
    await user.click(screen.getByRole('button', { name: /Default/i }));
    expect(document.documentElement.hasAttribute('data-text-size')).toBe(false);
  });

  test('clicking "High Contrast" applies data-contrast="high"', async () => {
    const user = userEvent.setup();
    render(<AccessibilityControlPanel features={['contrast']} />);
    await user.click(screen.getByRole('button', { name: /High Contrast/i }));
    expect(document.documentElement.getAttribute('data-contrast')).toBe('high');
  });

  test('clicking "Dark" applies data-color-scheme="dark"', async () => {
    const user = userEvent.setup();
    render(<AccessibilityControlPanel features={['colorScheme']} />);
    await user.click(screen.getByRole('button', { name: /Dark/i }));
    expect(document.documentElement.getAttribute('data-color-scheme')).toBe('dark');
  });

  test('clicking "Hide Chat" applies data-chatbot="off"', async () => {
    const user = userEvent.setup();
    render(<AccessibilityControlPanel features={['chatbot']} />);
    await user.click(screen.getByRole('button', { name: /Hide Chat/i }));
    expect(document.documentElement.getAttribute('data-chatbot')).toBe('off');
  });

  test('onChange fires with full preferences object on every change', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<AccessibilityControlPanel onChange={onChange} features={['textSize']} />);
    await user.click(screen.getByRole('button', { name: /Aa\+/i }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ textSize: 'increase' }));
  });

  test('localStorage.setItem called with preferences JSON on change', async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    render(<AccessibilityControlPanel features={['textSize']} />);
    await user.click(screen.getByRole('button', { name: /Aa\+/i }));
    expect(setItemSpy).toHaveBeenCalledWith(
      'gov-a11y-prefs',
      expect.stringContaining('"textSize":"increase"')
    );
    setItemSpy.mockRestore();
  });

  test('applyToRoot={false} does not modify document.documentElement', async () => {
    const user = userEvent.setup();
    render(<AccessibilityControlPanel applyToRoot={false} features={['contrast']} />);
    await user.click(screen.getByRole('button', { name: /High Contrast/i }));
    expect(document.documentElement.hasAttribute('data-contrast')).toBe(false);
  });

  test('custom storageKey is used for persistence', async () => {
    const user = userEvent.setup();
    render(<AccessibilityControlPanel storageKey="custom-prefs" features={['textSize']} />);
    await user.click(screen.getByRole('button', { name: /Aa\+/i }));
    expect(localStorage.getItem('custom-prefs')).not.toBeNull();
    expect(localStorage.getItem('gov-a11y-prefs')).toBeNull();
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────

describe('AccessibilityControlPanel — Accessibility', () => {
  test('root element has role="group" with aria-label', () => {
    render(<AccessibilityControlPanel />);
    const group = screen.getByRole('group', { name: /accessibility controls/i });
    expect(group).toBeInTheDocument();
  });

  test('toggle buttons use aria-pressed attribute', () => {
    render(<AccessibilityControlPanel features={['textSize']} />);
    const buttons = screen.getAllByRole('button');
    buttons.forEach((btn) => {
      expect(btn).toHaveAttribute('aria-pressed');
    });
  });

  test('active button has aria-pressed="true"', async () => {
    const user = userEvent.setup();
    render(<AccessibilityControlPanel features={['contrast']} />);
    const highBtn = screen.getByRole('button', { name: /High Contrast/i });
    await user.click(highBtn);
    expect(highBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('inactive buttons have aria-pressed="false"', async () => {
    const user = userEvent.setup();
    render(<AccessibilityControlPanel features={['contrast']} />);
    await user.click(screen.getByRole('button', { name: /High Contrast/i }));
    const defaultBtn = screen.getByRole('button', { name: /^Default$/i });
    expect(defaultBtn).toHaveAttribute('aria-pressed', 'false');
  });

  test('axe: zero violations', async () => {
    const { container } = render(<AccessibilityControlPanel />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations with subset of features', async () => {
    const { container } = render(
      <AccessibilityControlPanel features={['textSize', 'contrast']} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS Compliance ──────────────────────────────────────────────────────

describe('AccessibilityControlPanel — LWS compliance', () => {
  test('no inline event handlers in rendered HTML', () => {
    const { container } = render(<AccessibilityControlPanel />);
    assertNoInlineEventHandlers(container);
  });

  test('no <script> elements in rendered output', () => {
    const { container } = render(<AccessibilityControlPanel />);
    assertNoScriptInjection(container);
  });

  test(`${LWS_RULES.localStorageScope}: localStorage writes are expected (persists preferences)`, async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    render(<AccessibilityControlPanel features={['textSize']} />);
    await user.click(screen.getByRole('button', { name: /Aa\+/i }));
    expect(setItemSpy).toHaveBeenCalled();
    setItemSpy.mockRestore();
  });
});

// ─── Edge Cases ──────────────────────────────────────────────────────────

describe('AccessibilityControlPanel — Edge cases', () => {
  test('localStorage unavailable does not crash component', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    expect(() => {
      render(<AccessibilityControlPanel />);
    }).not.toThrow();
  });

  test('defaultValues overridden by stored localStorage values', () => {
    localStorage.setItem('gov-a11y-prefs', JSON.stringify({ textSize: 'decrease' }));
    render(
      <AccessibilityControlPanel
        defaultValues={{ textSize: 'increase' }}
        features={['textSize']}
      />
    );
    const decreaseBtn = screen.getByRole('button', { name: /Aa-/i });
    expect(decreaseBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('defaultValues used when no localStorage exists', () => {
    render(
      <AccessibilityControlPanel
        defaultValues={{ contrast: 'high' }}
        features={['contrast']}
      />
    );
    const highBtn = screen.getByRole('button', { name: /High Contrast/i });
    expect(highBtn).toHaveAttribute('aria-pressed', 'true');
  });
});
