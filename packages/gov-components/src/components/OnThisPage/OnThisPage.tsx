export interface OnThisPageHeading {
  id: string;
  text: string;
}

export interface OnThisPageProps {
  headings?: OnThisPageHeading[];
  title?: string;
  minHeadings?: number;
  showTopLinks?: boolean;
  className?: string;
}

export function OnThisPage({
  headings = [],
  title = 'On this page',
  minHeadings = 2,
  showTopLinks,
  className,
}: OnThisPageProps) {
  if (headings.length < minHeadings) return null;

  return (
    <nav
      className={['usa-in-page-nav', className].filter(Boolean).join(' ')}
      aria-label={title}
    >
      <h2 className="usa-in-page-nav__heading">{title}</h2>
      <ol className="usa-in-page-nav__list">
        {headings.map((heading) => (
          <li key={heading.id} className="usa-in-page-nav__item">
            <a
              href={`#${heading.id}`}
              className="usa-in-page-nav__link"
              onClick={(e) => {
                const target = document.getElementById(heading.id);
                if (target) {
                  e.preventDefault();
                  target.setAttribute('tabindex', '-1');
                  target.focus();
                }
              }}
            >
              {heading.text}
            </a>
          </li>
        ))}
        {showTopLinks && (
          <li className="usa-in-page-nav__item usa-in-page-nav__item--top">
            <a href="#top" className="usa-in-page-nav__top-link">
              Back to top
            </a>
          </li>
        )}
      </ol>
    </nav>
  );
}
