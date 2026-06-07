export type A11yFeature = 'textSize' | 'contrast' | 'colorScheme' | 'chatbot';

export interface A11yPreferences {
  textSize?: 'increase' | 'default' | 'decrease';
  contrast?: 'default' | 'high';
  colorScheme?: 'light' | 'dark' | 'auto';
  chatbot?: 'on' | 'off';
}

export interface AccessibilityControlPanelProps {
  features?: A11yFeature[];
  defaultValues?: Partial<A11yPreferences>;
  onChange?: (prefs: A11yPreferences) => void;
  applyToRoot?: boolean;
  storageKey?: string;
  className?: string;
}

const DEFAULT_FEATURES: A11yFeature[] = ['textSize', 'contrast', 'colorScheme', 'chatbot'];
const DEFAULT_STORAGE_KEY = 'gov-a11y-prefs';

function loadPrefs(storageKey: string): A11yPreferences {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) return JSON.parse(stored) as A11yPreferences;
  } catch { /* LWS or JSON parse error */ }
  return {};
}

function savePrefs(storageKey: string, prefs: A11yPreferences) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(prefs));
  } catch { /* LWS */ }
}

function applyRootAttributes(prefs: A11yPreferences) {
  const root = document.documentElement;
  try {
    if (prefs.textSize && prefs.textSize !== 'default') {
      root.setAttribute('data-text-size', prefs.textSize);
    } else {
      root.removeAttribute('data-text-size');
    }
    if (prefs.contrast && prefs.contrast !== 'default') {
      root.setAttribute('data-contrast', prefs.contrast);
    } else {
      root.removeAttribute('data-contrast');
    }
    if (prefs.colorScheme) {
      root.setAttribute('data-color-scheme', prefs.colorScheme);
    } else {
      root.removeAttribute('data-color-scheme');
    }
    if (prefs.chatbot) {
      root.setAttribute('data-chatbot', prefs.chatbot);
    } else {
      root.removeAttribute('data-chatbot');
    }
  } catch { /* LWS */ }
}

import { useEffect, useState } from 'react';

export function AccessibilityControlPanel({
  features = DEFAULT_FEATURES,
  defaultValues,
  onChange,
  applyToRoot = true,
  storageKey = DEFAULT_STORAGE_KEY,
  className,
}: AccessibilityControlPanelProps) {
  const [prefs, setPrefs] = useState<A11yPreferences>(() => {
    const stored = loadPrefs(storageKey);
    return { ...defaultValues, ...stored };
  });

  useEffect(() => {
    if (applyToRoot) applyRootAttributes(prefs);
  }, [prefs, applyToRoot]);

  function update(patch: Partial<A11yPreferences>) {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    savePrefs(storageKey, next);
    if (applyToRoot) applyRootAttributes(next);
    onChange?.(next);
  }

  const rootClasses = ['usa-a11y-panel', className].filter(Boolean).join(' ');

  return (
    <div className={rootClasses} role="group" aria-label="Accessibility controls">
      {features.includes('textSize') && (
        <div className="usa-a11y-panel__group" aria-label="Text size">
          <p className="usa-a11y-panel__group-label">Text size</p>
          {[
            { value: 'increase', label: 'Aa+' },
            { value: 'default', label: 'Default' },
            { value: 'decrease', label: 'Aa-' },
          ].map(({ value, label }) => (
            <button
              key={value}
              type="button"
              className="usa-a11y-panel__btn"
              aria-pressed={(prefs.textSize ?? 'default') === value}
              onClick={() => update({ textSize: value as A11yPreferences['textSize'] })}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {features.includes('contrast') && (
        <div className="usa-a11y-panel__group" aria-label="Contrast">
          <p className="usa-a11y-panel__group-label">Contrast</p>
          {[
            { value: 'default', label: 'Default' },
            { value: 'high', label: 'High Contrast' },
          ].map(({ value, label }) => (
            <button
              key={value}
              type="button"
              className="usa-a11y-panel__btn"
              aria-pressed={(prefs.contrast ?? 'default') === value}
              onClick={() => update({ contrast: value as A11yPreferences['contrast'] })}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {features.includes('colorScheme') && (
        <div className="usa-a11y-panel__group" aria-label="Color scheme">
          <p className="usa-a11y-panel__group-label">Color scheme</p>
          {[
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
            { value: 'auto', label: 'Auto' },
          ].map(({ value, label }) => (
            <button
              key={value}
              type="button"
              className="usa-a11y-panel__btn"
              aria-pressed={(prefs.colorScheme ?? 'light') === value}
              onClick={() => update({ colorScheme: value as A11yPreferences['colorScheme'] })}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {features.includes('chatbot') && (
        <div className="usa-a11y-panel__group" aria-label="Chat assistant">
          <p className="usa-a11y-panel__group-label">Chat assistant</p>
          {[
            { value: 'on', label: 'Show Chat' },
            { value: 'off', label: 'Hide Chat' },
          ].map(({ value, label }) => (
            <button
              key={value}
              type="button"
              className="usa-a11y-panel__btn"
              aria-pressed={(prefs.chatbot ?? 'on') === value}
              onClick={() => update({ chatbot: value as A11yPreferences['chatbot'] })}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
