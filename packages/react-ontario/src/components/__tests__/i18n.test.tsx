/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * i18n contract tests for all language-aware Ontario components.
 *
 * Contract (I18N-1 / I18N-2):
 *   - When rendered inside OntarioProvider, the component must forward the
 *     context language to the upstream Stencil element (data-prop-language).
 *   - An explicit `language` prop on the component must override the context value.
 *   - When rendered outside any OntarioProvider, the component must default to "en".
 *
 * Each describe block covers one language-aware component with three tests.
 */
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { OntarioProvider } from '../../context/OntarioContext';
import { OntarioAccordion } from '../OntarioAccordion/OntarioAccordion';
import { OntarioBackToTop } from '../OntarioBackToTop/OntarioBackToTop';
import { OntarioCheckboxes } from '../OntarioCheckboxes/OntarioCheckboxes';
import { OntarioDateInput } from '../OntarioDateInput/OntarioDateInput';
import { OntarioDropdownList } from '../OntarioDropdownList/OntarioDropdownList';
import { OntarioFooter } from '../OntarioFooter/OntarioFooter';
import { OntarioHeader } from '../OntarioHeader/OntarioHeader';
import { OntarioHeaderMenuTabs } from '../OntarioHeaderMenuTabs/OntarioHeaderMenuTabs';
import { OntarioHeaderOverflowMenu } from '../OntarioHeaderOverflowMenu/OntarioHeaderOverflowMenu';
import { OntarioHintExpander } from '../OntarioHintExpander/OntarioHintExpander';
import { OntarioInput } from '../OntarioInput/OntarioInput';
import { OntarioLanguageToggle } from '../OntarioLanguageToggle/OntarioLanguageToggle';
import { OntarioLoadingIndicator } from '../OntarioLoadingIndicator/OntarioLoadingIndicator';
import { OntarioRadioButtons } from '../OntarioRadioButtons/OntarioRadioButtons';
import { OntarioSearchBox } from '../OntarioSearchBox/OntarioSearchBox';
import { OntarioStepIndicator } from '../OntarioStepIndicator/OntarioStepIndicator';
import { OntarioSummaryList } from '../OntarioSummaryList/OntarioSummaryList';
import { OntarioTask } from '../OntarioTask/OntarioTask';
import { OntarioTaskList } from '../OntarioTaskList/OntarioTaskList';
import { OntarioTextarea } from '../OntarioTextarea/OntarioTextarea';

// ---------------------------------------------------------------------------
// Single vi.mock covers all 20 components — all are in the same upstream package
// ---------------------------------------------------------------------------
vi.mock('@ongov/ontario-design-system-component-library-react', () => {
  const makeStub = (testId: string) =>
    vi.fn((props: Record<string, unknown>) => {
      const attrs: Record<string, string> = {};
      for (const [k, v] of Object.entries(props)) {
        if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
          attrs[`data-prop-${k.toLowerCase()}`] = String(v);
        }
      }
      return <div data-testid={testId} {...attrs} />;
    });

  return {
    OntarioAccordion: makeStub('mock-ontarioaccoordion-i18n'),
    OntarioBackToTop: makeStub('mock-ontariobacktotop-i18n'),
    OntarioCheckboxes: makeStub('mock-ontariocheckboxes-i18n'),
    OntarioDateInput: makeStub('mock-ontariodateinput-i18n'),
    OntarioDropdownList: makeStub('mock-ontariodropdownlist-i18n'),
    OntarioFooter: makeStub('mock-ontariofooter-i18n'),
    OntarioHeader: makeStub('mock-ontarioheader-i18n'),
    OntarioHeaderMenuTabs: makeStub('mock-ontarioheadermenutabs-i18n'),
    OntarioHeaderOverflowMenu: makeStub('mock-ontarioheaderoverflowmenu-i18n'),
    OntarioHintExpander: makeStub('mock-ontariohintexpander-i18n'),
    OntarioInput: makeStub('mock-ontarioinput-i18n'),
    OntarioLanguageToggle: makeStub('mock-ontariolanguagetoggle-i18n'),
    OntarioLoadingIndicator: makeStub('mock-ontarioloadingindicator-i18n'),
    OntarioRadioButtons: makeStub('mock-ontarioradiobuttons-i18n'),
    OntarioSearchBox: makeStub('mock-ontariosearchbox-i18n'),
    OntarioStepIndicator: makeStub('mock-ontariostepindicator-i18n'),
    OntarioSummaryList: makeStub('mock-ontariosummarylist-i18n'),
    OntarioTask: makeStub('mock-ontariotask-i18n'),
    OntarioTaskList: makeStub('mock-ontariotasklist-i18n'),
    OntarioTextarea: makeStub('mock-ontariotextarea-i18n'),
    setAssetPath: vi.fn(),
  };
});

// ---------------------------------------------------------------------------
// Shared menu items fixture for header components
// ---------------------------------------------------------------------------
const MENU_ITEMS = [{ title: 'Home', href: 'https://ontario.ca' }];

// ---------------------------------------------------------------------------
// Helper to assert the three-test i18n contract for a single component
// ---------------------------------------------------------------------------
function assertI18nContract(
  testId: string,
  renderFn: (language?: 'en' | 'fr') => React.ReactElement,
) {
  it('defaults to "en" when rendered outside any OntarioProvider', () => {
    render(renderFn());
    expect(screen.getByTestId(testId)).toHaveAttribute('data-prop-language', 'en');
  });

  it('reads "fr" from OntarioProvider when no language prop is set', () => {
    render(<OntarioProvider language="fr">{renderFn()}</OntarioProvider>);
    expect(screen.getByTestId(testId)).toHaveAttribute('data-prop-language', 'fr');
  });

  it('explicit language prop overrides OntarioProvider value', () => {
    render(<OntarioProvider language="fr">{renderFn('en')}</OntarioProvider>);
    expect(screen.getByTestId(testId)).toHaveAttribute('data-prop-language', 'en');
  });
}

// ---------------------------------------------------------------------------
// Per-component i18n suites
// ---------------------------------------------------------------------------

describe('OntarioAccordion — i18n contract', () => {
  assertI18nContract('mock-ontarioaccoordion-i18n', (language) => (
    <OntarioAccordion {...(language ? { language } : {})} />
  ));
});

describe('OntarioBackToTop — i18n contract', () => {
  assertI18nContract('mock-ontariobacktotop-i18n', (language) => (
    <OntarioBackToTop {...(language ? { language } : {})} />
  ));
});

describe('OntarioCheckboxes — i18n contract', () => {
  assertI18nContract('mock-ontariocheckboxes-i18n', (language) => (
    <OntarioCheckboxes {...(language ? { language } : {})} />
  ));
});

describe('OntarioDateInput — i18n contract', () => {
  assertI18nContract('mock-ontariodateinput-i18n', (language) => (
    <OntarioDateInput {...(language ? { language } : {})} />
  ));
});

describe('OntarioDropdownList — i18n contract', () => {
  assertI18nContract('mock-ontariodropdownlist-i18n', (language) => (
    <OntarioDropdownList {...(language ? { language } : {})} />
  ));
});

describe('OntarioFooter — i18n contract', () => {
  assertI18nContract('mock-ontariofooter-i18n', (language) => (
    <OntarioFooter {...(language ? { language } : {})} />
  ));
});

describe('OntarioHeader — i18n contract', () => {
  assertI18nContract('mock-ontarioheader-i18n', (language) => (
    <OntarioHeader {...(language ? { language } : {})} />
  ));
});

describe('OntarioHeaderMenuTabs — i18n contract', () => {
  assertI18nContract('mock-ontarioheadermenutabs-i18n', (language) => (
    <OntarioHeaderMenuTabs menuItems={MENU_ITEMS} {...(language ? { language } : {})} />
  ));
});

describe('OntarioHeaderOverflowMenu — i18n contract', () => {
  assertI18nContract('mock-ontarioheaderoverflowmenu-i18n', (language) => (
    <OntarioHeaderOverflowMenu menuItems={MENU_ITEMS} {...(language ? { language } : {})} />
  ));
});

describe('OntarioHintExpander — i18n contract', () => {
  assertI18nContract('mock-ontariohintexpander-i18n', (language) => (
    <OntarioHintExpander {...(language ? { language } : {})} />
  ));
});

describe('OntarioInput — i18n contract', () => {
  assertI18nContract('mock-ontarioinput-i18n', (language) => (
    <OntarioInput {...(language ? { language } : {})} />
  ));
});

describe('OntarioLanguageToggle — i18n contract', () => {
  assertI18nContract('mock-ontariolanguagetoggle-i18n', (language) => (
    <OntarioLanguageToggle {...(language ? { language } : {})} />
  ));
});

describe('OntarioLoadingIndicator — i18n contract', () => {
  assertI18nContract('mock-ontarioloadingindicator-i18n', (language) => (
    <OntarioLoadingIndicator {...(language ? { language } : {})} />
  ));
});

describe('OntarioRadioButtons — i18n contract', () => {
  assertI18nContract('mock-ontarioradiobuttons-i18n', (language) => (
    <OntarioRadioButtons {...(language ? { language } : {})} />
  ));
});

describe('OntarioSearchBox — i18n contract', () => {
  assertI18nContract('mock-ontariosearchbox-i18n', (language) => (
    <OntarioSearchBox {...(language ? { language } : {})} />
  ));
});

describe('OntarioStepIndicator — i18n contract', () => {
  assertI18nContract('mock-ontariostepindicator-i18n', (language) => (
    <OntarioStepIndicator {...(language ? { language } : {})} />
  ));
});

describe('OntarioSummaryList — i18n contract', () => {
  assertI18nContract('mock-ontariosummarylist-i18n', (language) => (
    <OntarioSummaryList {...(language ? { language } : {})} />
  ));
});

describe('OntarioTask — i18n contract', () => {
  assertI18nContract('mock-ontariotask-i18n', (language) => (
    <OntarioTask {...(language ? { language } : {})} />
  ));
});

describe('OntarioTaskList — i18n contract', () => {
  assertI18nContract('mock-ontariotasklist-i18n', (language) => (
    <OntarioTaskList {...(language ? { language } : {})} />
  ));
});

describe('OntarioTextarea — i18n contract', () => {
  assertI18nContract('mock-ontariotextarea-i18n', (language) => (
    <OntarioTextarea {...(language ? { language } : {})} />
  ));
});
