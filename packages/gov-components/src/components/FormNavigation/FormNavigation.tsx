import { sanitizeHref } from '../../utils/sanitizeHref';

export type FormNavSectionStatus = 'completed' | 'in-progress' | 'not-started' | 'locked' | 'error';

export interface FormNavSection {
  id: string;
  label: string;
  status?: FormNavSectionStatus;
  href?: string;
  errorCount?: number;
}

export interface FormNavigationProps {
  sections: FormNavSection[];
  currentSectionId?: string;
  heading?: string;
  onNavigate?: (sectionId: string) => void;
  className?: string;
}

export function FormNavigation({
  sections,
  currentSectionId,
  heading = 'Form sections',
  onNavigate,
  className,
}: FormNavigationProps) {
  return (
    <nav
      className={['usa-form-nav', className].filter(Boolean).join(' ')}
      aria-label={heading}
    >
      <ol className="usa-form-nav__list">
        {sections.map((section) => {
          const isCurrent = section.id === currentSectionId;
          const isLocked = section.status === 'locked';

          const itemClasses = [
            'usa-form-nav__item',
            section.status ? `usa-form-nav__item--${section.status}` : null,
            isCurrent ? 'usa-form-nav__item--current' : null,
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <li key={section.id} className={itemClasses}>
              {isLocked ? (
                <span className="usa-form-nav__link" aria-disabled="true">
                  {section.label}
                </span>
              ) : (
                <a
                  href={sanitizeHref(section.href ?? `#${section.id}`)}
                  className="usa-form-nav__link"
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(section.id);
                    }
                  }}
                >
                  {section.label}
                  {section.errorCount != null && section.errorCount > 0 && (
                    <>
                      <span className="usa-form-nav__error-badge" aria-hidden="true">
                        {section.errorCount}
                      </span>
                      <span className="usa-sr-only">
                        {section.errorCount} error{section.errorCount !== 1 ? 's' : ''}
                      </span>
                    </>
                  )}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
