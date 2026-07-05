/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useState, useRef, useCallback, type ReactNode, type KeyboardEvent } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  activeTab?: string;
  defaultActiveTab?: string;
  onChange?: (tabId: string) => void;
  ariaLabel?: string;
  className?: string;
}

export function Tabs({
  items,
  activeTab,
  defaultActiveTab,
  onChange,
  ariaLabel,
  className,
}: TabsProps) {
  const [internalActiveTab, setInternalActiveTab] = useState<string>(
    defaultActiveTab ?? items[0]?.id ?? ''
  );

  const isControlled = activeTab !== undefined;
  const currentActiveTab = isControlled ? activeTab : internalActiveTab;

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activateTab = useCallback(
    (tabId: string) => {
      if (!isControlled) {
        setInternalActiveTab(tabId);
      }
      onChange?.(tabId);
    },
    [isControlled, onChange]
  );

  const getEnabledIndices = useCallback((): number[] => {
    return items.reduce<number[]>((acc, item, index) => {
      if (!item.disabled) {
        acc.push(index);
      }
      return acc;
    }, []);
  }, [items]);

  const focusAndActivate = useCallback(
    (index: number) => {
      tabRefs.current[index]?.focus();
      activateTab(items[index].id);
    },
    [activateTab, items]
  );

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    const enabledIndices = getEnabledIndices();
    if (enabledIndices.length === 0) return;

    const currentEnabledPos = enabledIndices.indexOf(currentIndex);

    switch (event.key) {
      case 'ArrowRight': {
        event.preventDefault();
        const nextPos =
          currentEnabledPos + 1 >= enabledIndices.length ? 0 : currentEnabledPos + 1;
        focusAndActivate(enabledIndices[nextPos]);
        break;
      }
      case 'ArrowLeft': {
        event.preventDefault();
        const prevPos =
          currentEnabledPos - 1 < 0
            ? enabledIndices.length - 1
            : currentEnabledPos - 1;
        focusAndActivate(enabledIndices[prevPos]);
        break;
      }
      case 'Home': {
        event.preventDefault();
        focusAndActivate(enabledIndices[0]);
        break;
      }
      case 'End': {
        event.preventDefault();
        focusAndActivate(enabledIndices[enabledIndices.length - 1]);
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        activateTab(items[currentIndex].id);
        break;
      }
      default:
        break;
    }
  }

  const wrapperClass = className
    ? `usa-tab-group ${className}`
    : 'usa-tab-group';

  return (
    <div className={wrapperClass}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="usa-tab-group__tabs"
      >
        {items.map((item, index) => {
          const isActive = item.id === currentActiveTab;
          const tabButtonClass = isActive
            ? 'usa-tab-group__tab usa-tab-group__tab--active'
            : 'usa-tab-group__tab';

          return (
            <button
              key={item.id}
              id={`${item.id}-tab`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${item.id}-panel`}
              className={tabButtonClass}
              disabled={item.disabled}
              tabIndex={isActive ? 0 : -1}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              onClick={() => activateTab(item.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => {
        const isActive = item.id === currentActiveTab;
        return (
          <div
            key={item.id}
            id={`${item.id}-panel`}
            role="tabpanel"
            aria-labelledby={`${item.id}-tab`}
            tabIndex={0}
            className="usa-tab-group__content"
            hidden={!isActive}
          >
            {item.content}
          </div>
        );
      })}
    </div>
  );
}
