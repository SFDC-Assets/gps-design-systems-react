/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */

// ─── Context & Provider ───────────────────────────────────────────────────────
export {
  SfGpsDsUsGovProvider,
  SfGpsDsUsGovContext,
  useSfGpsDsUsGov,
} from './context/SfGpsDsUsGovContext';
export type {
  SfGpsDsUsGovContextValue,
  SfGpsDsUsGovProviderProps,
} from './context/SfGpsDsUsGovContext';

export { UswdsI18nProvider } from './context/I18nProvider';
export type { UswdsI18nProviderProps } from './context/I18nProvider';

// ─── Hooks ────────────────────────────────────────────────────────────────────
export { useUniqueId } from './hooks/useUniqueId';
export { useAssets } from './hooks/useAssets';
export { useAccStyleTokens } from './hooks/useAccStyleTokens';

// ─── Utilities ────────────────────────────────────────────────────────────────
export {
  generateId,
  computeAriaDescribedBy,
  parseOptionsJson,
  decorateOptions,
  decorateCheckboxOptions,
  coerceBool,
} from './utils/formUtils';
export type {
  OptionItem,
  DecoratedOption,
  DecoratedCheckboxOption,
} from './utils/formUtils';

// ─── Tier 1: Layout & Structure ───────────────────────────────────────────────
export { Banner } from './components/Banner';
export type { BannerProps, BannerType } from './components/Banner';

export { Header } from './components/Header';
export type { HeaderProps } from './components/Header';

export { Footer } from './components/Footer';
export type { FooterProps } from './components/Footer';

export { Hero } from './components/Hero';
export type { HeroProps } from './components/Hero';

export { Section } from './components/Section';
export type { SectionProps } from './components/Section';

export { Skipnav } from './components/Skipnav';
export type { SkipnavProps } from './components/Skipnav';

// ─── Tier 1: Navigation ───────────────────────────────────────────────────────
export { Nav } from './components/Nav';
export type { NavProps, NavItem, NavSubItem } from './components/Nav';

export { Breadcrumb } from './components/Breadcrumb';
export type { BreadcrumbProps } from './components/Breadcrumb';

export { Sidenav } from './components/Sidenav';
export type { SidenavProps } from './components/Sidenav';

export { InPageNav } from './components/InPageNav';
export type { InPageNavProps } from './components/InPageNav';

export { Pagination } from './components/Pagination';
export type { PaginationProps } from './components/Pagination';

export { StepIndicator } from './components/StepIndicator';
export type { StepIndicatorProps } from './components/StepIndicator';

// ─── Tier 1: Alerts & Notifications ──────────────────────────────────────────
export { Alert } from './components/Alert';
export type {
  AlertProps,
  AlertVariant,
  HeadingLevel,
} from './components/Alert';

export { SiteAlert } from './components/SiteAlert';
export type { SiteAlertProps } from './components/SiteAlert';

// ─── Tier 1: Content & Display ────────────────────────────────────────────────
export { Card } from './components/Card';
export type { CardProps } from './components/Card';

export { CardGroup } from './components/CardGroup';
export type { CardGroupProps } from './components/CardGroup';

export { Accordion } from './components/Accordion';
export type { AccordionProps, AccordionItem } from './components/Accordion';

export { Modal } from './components/Modal';
export type { ModalProps, ModalHandle } from './components/Modal';

export { Table } from './components/Table';
export type { TableProps, TableHeader, TableCell, SortDirection, SortChangeDetail } from './components/Table';

export { Collection } from './components/Collection';
export type { CollectionProps } from './components/Collection';

export { MediaBlock } from './components/MediaBlock';
export type { MediaBlockProps } from './components/MediaBlock';

export { ProseBlock } from './components/ProseBlock';
export type { ProseBlockProps } from './components/ProseBlock';

export { SummaryBox } from './components/SummaryBox';
export type { SummaryBoxProps } from './components/SummaryBox';

export { ProcessList } from './components/ProcessList';
export type { ProcessListProps } from './components/ProcessList';

export { IconList } from './components/IconList';
export type { IconListProps } from './components/IconList';

export { ErrorSummary } from './components/ErrorSummary';
export type { ErrorSummaryProps } from './components/ErrorSummary';

// ─── Tier 1: Atoms ───────────────────────────────────────────────────────────
export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';

export { ButtonGroup } from './components/ButtonGroup';
export type { ButtonGroupProps } from './components/ButtonGroup';

export { Tag } from './components/Tag';
export type { TagProps } from './components/Tag';

export { Icon } from './components/Icon';
export type { IconProps } from './components/Icon';

export { Tooltip } from './components/Tooltip';
export type { TooltipProps } from './components/Tooltip';

export { Identifier } from './components/Identifier';
export type { IdentifierProps } from './components/Identifier';

export { Search } from './components/Search';
export type { SearchProps } from './components/Search';

// ─── Tier 2: Form Components ──────────────────────────────────────────────────
export { Input } from './components/Input';
export type { InputProps, InputHandle } from './components/Input';

export { Select } from './components/Select';
export type { SelectProps, SelectHandle } from './components/Select';

export { Checkbox, CheckboxGroup } from './components/Checkbox';
export type { CheckboxProps, CheckboxHandle, CheckboxGroupProps } from './components/Checkbox';

export { Radio, RadioGroup } from './components/Radio';
export type { RadioProps, RadioGroupProps } from './components/Radio';

export { Textarea } from './components/Textarea';
export type { TextareaProps, TextareaHandle } from './components/Textarea';

export { FileInput } from './components/FileInput';
export type { FileInputProps } from './components/FileInput';

export { RangeInput } from './components/RangeInput';
export type { RangeInputProps } from './components/RangeInput';

export { CharacterCount } from './components/CharacterCount';
export type { CharacterCountProps } from './components/CharacterCount';

export { PasswordToggle } from './components/PasswordToggle';
export type { PasswordToggleProps } from './components/PasswordToggle';

export { InputMask } from './components/InputMask';
export type { InputMaskProps } from './components/InputMask';

export { InputPrefixSuffix } from './components/InputPrefixSuffix';
export type { InputPrefixSuffixProps } from './components/InputPrefixSuffix';

export { ComboBox } from './components/ComboBox';
export type { ComboBoxProps, ComboBoxHandle } from './components/ComboBox';

export { DatePicker } from './components/DatePicker';
export type {
  DatePickerProps,
  DatePickerHandle,
} from './components/DatePicker';

export { DateRangePicker } from './components/DateRangePicker';
export type { DateRangePickerProps } from './components/DateRangePicker';

export { TimePicker } from './components/TimePicker';
export type { TimePickerProps } from './components/TimePicker';

export { MemorableDate } from './components/MemorableDate';
export type { MemorableDateProps } from './components/MemorableDate';

// ─── Tier 2: Layout Utilities ────────────────────────────────────────────────
export { GridContainer } from './components/Grid';
export type { GridContainerProps, GridContainerVariant } from './components/Grid';

export { Grid } from './components/Grid';
export type { GridProps, ColValue } from './components/Grid';

// ─── Tier 2: Form Primitives ──────────────────────────────────────────────────
export { Form } from './components/Form';
export type { FormProps } from './components/Form';

export { FormGroup } from './components/FormGroup';
export type { FormGroupProps } from './components/FormGroup';

export { Label } from './components/Label';
export type { LabelProps } from './components/Label';

// ─── Tier 2: Validation ───────────────────────────────────────────────────────
export { ValidationChecklist } from './components/ValidationChecklist';
export type { ValidationChecklistProps, ValidationChecklistItem } from './components/ValidationChecklist';

// ─── Tier 1: Link ─────────────────────────────────────────────────────────────
export { Link } from './components/Link';
export type { LinkProps } from './components/Link';

// ─── Tier 3: Navigation & Overlay Utilities ───────────────────────────────────
export { LanguageSelector } from './components/LanguageSelector';
export type {
  LanguageSelectorProps,
  LanguageOption,
} from './components/LanguageSelector';

export { SidePanel } from './components/SidePanel';
export type { SidePanelProps, SidePanelSide, SidePanelHandle } from './components/SidePanel';

// Tabs
export { Tabs } from './components/Tabs';
export type { TabsProps, TabItem } from './components/Tabs';

