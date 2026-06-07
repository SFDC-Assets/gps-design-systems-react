export interface SortOption {
  value: string;
  label: string;
}

export interface ResultsBarProps {
  totalResults: number;
  startIndex: number;
  endIndex: number;
  itemLabel?: string;
  sortOptions?: SortOption[];
  currentSort?: string;
  onSortChange?: (value: string) => void;
  viewOptions?: string[];
  currentView?: string;
  onViewChange?: (view: string) => void;
  loading?: boolean;
  className?: string;
}

export function ResultsBar({
  totalResults,
  startIndex,
  endIndex,
  itemLabel = 'results',
  sortOptions,
  currentSort,
  onSortChange,
  viewOptions,
  currentView,
  onViewChange,
  loading,
  className,
}: ResultsBarProps) {
  const countText = totalResults === 0
    ? `Showing 0 ${itemLabel}`
    : `Showing ${startIndex}–${endIndex} of ${totalResults} ${itemLabel}`;

  return (
    <div
      className={['usa-results-bar', className].filter(Boolean).join(' ')}
      aria-busy={loading || undefined}
    >
      <p className="usa-results-bar__count" aria-live="polite">
        {loading ? '…' : countText}
      </p>

      {sortOptions && sortOptions.length > 0 && (
        <div className="usa-results-bar__sort">
          <label htmlFor="results-sort" className="usa-label">Sort by</label>
          <select
            id="results-sort"
            className="usa-select"
            value={currentSort}
            onChange={(e) => onSortChange?.(e.target.value)}
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      )}

      {viewOptions && viewOptions.length > 0 && (
        <div className="usa-results-bar__views">
          {viewOptions.map((view) => (
            <button
              key={view}
              type="button"
              className="usa-button usa-button--unstyled"
              aria-label={`${view} view`}
              aria-pressed={currentView === view ? 'true' : 'false'}
              onClick={() => onViewChange?.(view)}
            >
              {view}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
