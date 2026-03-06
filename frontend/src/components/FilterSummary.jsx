import React from "react";
import "./FilterSummary.css";

export default function FilterSummary({ filterGenre, sort, search, total }) {
  const hasActiveFilters = filterGenre.length > 0 || search !== "";

  return (
    <div className="filter-summary">
      <div className="summary-header">
        <span className="summary-title">Active Filters & Sort</span>
      </div>
      <div className="summary-content">
        <div className="summary-item">
          <span className="summary-label">Results:</span>
          <span className="summary-value">{total} movies</span>
        </div>
        {search && (
          <div className="summary-item highlight">
            <span className="summary-label">Search:</span>
            <span className="summary-value">"{search}"</span>
          </div>
        )}
        <div className="summary-item">
          <span className="summary-label">Sort:</span>
          <span className="summary-value">
            {sort.sort.charAt(0).toUpperCase() + sort.sort.slice(1)} ({sort.order === "desc" ? "Descending" : "Ascending"})
          </span>
        </div>
        {filterGenre.length > 0 && (
          <div className="summary-item highlight">
            <span className="summary-label">Genres:</span>
            <span className="summary-value">{filterGenre.join(", ")}</span>
          </div>
        )}
      </div>
      {!hasActiveFilters && (
        <div className="no-filters">No filters applied - showing all movies</div>
      )}
    </div>
  );
}
