import { useState } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface PopularSearch {
  label: string;
  href: string;
}

export interface HeroSearchField {
  id: string;
  label: string;
  placeholder?: string;
}

export interface HeroSearchProps {
  heading: string;
  subheading?: string;
  searchField: HeroSearchField;
  popularSearches?: PopularSearch[];
  backgroundImage?: string;
  submitLabel?: string;
  onSearch: (value: string) => void;
  className?: string;
}

export function HeroSearch({
  heading,
  subheading,
  searchField,
  popularSearches,
  backgroundImage,
  submitLabel = 'Search',
  onSearch,
  className,
}: HeroSearchProps) {
  const [value, setValue] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch(value);
  }

  const bgStyle = backgroundImage
    ? { backgroundImage: `url(${backgroundImage})` }
    : undefined;

  return (
    <section
      className={['usa-hero', 'usa-hero--search', className].filter(Boolean).join(' ')}
      style={bgStyle}
    >
      <div className="usa-hero__body">
      <div className="usa-hero__callout">
        <h1 className="usa-hero__heading">{heading}</h1>
        {subheading && <p className="usa-hero__subheading">{subheading}</p>}
        <form role="search" aria-label="Search" onSubmit={handleSubmit}>
          <label className="usa-label" htmlFor={searchField.id}>
            {searchField.label}
          </label>
          <input
            id={searchField.id}
            className="usa-input"
            type="search"
            placeholder={searchField.placeholder}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button type="submit" className="usa-button">{submitLabel}</button>
        </form>
        {popularSearches && popularSearches.length > 0 && (
          <nav className="usa-hero__popular-searches" aria-label="Popular searches">
            <ul>
              {popularSearches.map((s, i) => (
                <li key={i}>
                  <a href={sanitizeHref(s.href)}>{s.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      </div>
    </section>
  );
}
