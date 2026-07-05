/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
export { OntarioProvider, useOntario } from './context/OntarioContext';
export type { OntarioContextValue, OntarioProviderProps } from './context/OntarioContext';
export { safeHtml, resetPurifier } from './utils/safeHtml';
export { sanitizeHref } from './utils/sanitizeHref';

// Components — one export per component directory
export * from './components/OntarioAccordion';
export * from './components/OntarioAside';
export * from './components/OntarioBackToTop';
export * from './components/OntarioBadge';
export * from './components/OntarioBlockquote';
export * from './components/OntarioButton';
export * from './components/OntarioCallout';
export * from './components/OntarioCard';
export * from './components/OntarioCardCollection';
export * from './components/OntarioCheckboxes';
export * from './components/OntarioCriticalAlert';
export * from './components/OntarioDateInput';
export * from './components/OntarioDropdownList';
export * from './components/OntarioFieldset';
export * from './components/OntarioFooter';
export * from './components/OntarioFormContainer';
export * from './components/OntarioHeader';
export * from './components/OntarioHeaderMenuTabs';
export * from './components/OntarioHeaderOverflowMenu';
export * from './components/OntarioHintExpander';
export * from './components/OntarioHintText';
export * from './components/OntarioInput';
export * from './components/OntarioLanguageToggle';
export * from './components/OntarioLoadingIndicator';
export * from './components/OntarioPageAlert';
export * from './components/OntarioRadioButtons';
export * from './components/OntarioSearchBox';
export * from './components/OntarioStepIndicator';
// OntarioSummaryList intentionally excluded — upstream package does not export it.
// Remove once upstream ships the component or a custom wrapper is built.
export * from './components/OntarioTable';
export * from './components/OntarioTask';
export * from './components/OntarioTaskList';
export * from './components/OntarioTextarea';
