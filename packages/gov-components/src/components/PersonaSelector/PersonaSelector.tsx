import { useState } from 'react';
import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface Persona {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  description?: string;
}

export interface PersonaSelectorProps {
  personas: Persona[];
  mode?: 'navigate' | 'filter';
  selectedId?: string;
  onSelect?: (persona: Persona) => void;
  maxVisible?: number;
  className?: string;
}

const EXPAND_ID = 'persona-selector-expanded';

export function PersonaSelector({
  personas,
  mode = 'navigate',
  selectedId,
  onSelect,
  maxVisible = 6,
  className,
}: PersonaSelectorProps) {
  const [expanded, setExpanded] = useState(false);

  const hasOverflow = maxVisible > 0 && personas.length > maxVisible;
  const visible = hasOverflow && !expanded ? personas.slice(0, maxVisible) : personas;

  const rootClasses = ['usa-persona-selector', className].filter(Boolean).join(' ');

  function renderPersona(persona: Persona) {
    const iconNode = persona.icon ? (
      <span aria-hidden="true" className="usa-card__icon">
        {persona.icon}
      </span>
    ) : null;

    const inner = (
      <>
        {iconNode}
        <span className="usa-card__heading">{persona.label}</span>
      </>
    );

    if (mode === 'filter') {
      const isSelected = persona.id === selectedId;
      return (
        <li key={persona.id} className="usa-card usa-card--persona">
          <button
            type="button"
            className="usa-card__link"
            aria-pressed={isSelected ? 'true' : 'false'}
            onClick={() => onSelect?.(persona)}
          >
            {inner}
          </button>
        </li>
      );
    }

    return (
      <li key={persona.id} className="usa-card usa-card--persona">
        <a
          className="usa-card__link"
          href={sanitizeHref(persona.href)}
        >
          {inner}
        </a>
      </li>
    );
  }

  return (
    <div className={rootClasses}>
      <ul id={EXPAND_ID} className="usa-card-group">
        {visible.map(renderPersona)}
      </ul>
      {hasOverflow && (
        <button
          type="button"
          className="usa-persona-selector__expand usa-button usa-button--unstyled"
          aria-expanded={expanded ? 'true' : 'false'}
          aria-controls={EXPAND_ID}
          onClick={() => setExpanded((e) => !e)}
        >
          {expanded ? 'View less' : 'View more'}
        </button>
      )}
    </div>
  );
}
