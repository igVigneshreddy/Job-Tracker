const statuses = ['All', 'Applied', 'Interview', 'Offer', 'Rejected'];

export default function FilterBar({ filters, onChange, onClear }) {
  const isActive = Boolean(filters.search || filters.status !== 'All');

  return (
    <section className="filter-bar" aria-label="Filter applications">
      <label className="search-field">
        <span className="sr-only">Search company or role</span>
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          type="search"
          placeholder="Search company or role..."
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
        />
      </label>
      <label className="status-filter">
        <span className="sr-only">Filter by status</span>
        <select
          value={filters.status}
          onChange={(event) => onChange({ ...filters, status: event.target.value })}
        >
          {statuses.map((status) => (
            <option key={status} value={status}>{status === 'All' ? 'All statuses' : status}</option>
          ))}
        </select>
      </label>
      {isActive && (
        <button className="button button-quiet clear-button" type="button" onClick={onClear}>
          Clear filters
        </button>
      )}
    </section>
  );
}
