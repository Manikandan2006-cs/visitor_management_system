const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'today', label: 'Today' },
  { key: 'inside', label: 'Inside' },
  { key: 'completed', label: 'Completed' },
];

export default function SearchBar({ query, onQueryChange, filter, onFilterChange }) {
  return (
    <div className="search-bar">
      <div className="search-bar__input">
        <span aria-hidden="true">⌕</span>
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by name, mobile, company, or person to meet"
        />
        {query && (
          <button className="link-btn" onClick={() => onQueryChange('')} aria-label="Clear search">
            ✕
          </button>
        )}
      </div>
      <div className="search-bar__filters">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`chip ${filter === f.key ? 'chip--active' : ''}`}
            onClick={() => onFilterChange(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
