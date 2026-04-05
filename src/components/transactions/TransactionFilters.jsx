import React from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';

export default function TransactionFilters() {
  const { state, actions } = useApp();
  const { filters } = state;

  const setFilter = (key, val) => actions.setFilter({ [key]: val });
  const hasActiveFilters = filters.search || filters.type !== 'all' || filters.category !== 'all'
    || filters.dateFrom || filters.dateTo;

  return (
    <div className="filters-bar">
      {/* Search */}
      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          id="tx-search"
          type="text"
          placeholder="Search transactions..."
          value={filters.search}
          onChange={e => setFilter('search', e.target.value)}
          aria-label="Search transactions"
        />
      </div>

      {/* Type filter */}
      <select
        id="filter-type"
        className="filter-select"
        value={filters.type}
        onChange={e => setFilter('type', e.target.value)}
        aria-label="Filter by type"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Category filter */}
      <select
        id="filter-category"
        className="filter-select"
        value={filters.category}
        onChange={e => setFilter('category', e.target.value)}
        aria-label="Filter by category"
      >
        <option value="all">All Categories</option>
        {Object.keys(CATEGORIES).map(cat => (
          <option key={cat} value={cat}>
            {CATEGORIES[cat].icon} {cat}
          </option>
        ))}
      </select>

      {/* Date from */}
      <input
        id="filter-date-from"
        type="date"
        value={filters.dateFrom}
        onChange={e => setFilter('dateFrom', e.target.value)}
        style={{ width: 'auto', minWidth: '136px' }}
        aria-label="Filter from date"
        title="From date"
      />

      {/* Date to */}
      <input
        id="filter-date-to"
        type="date"
        value={filters.dateTo}
        onChange={e => setFilter('dateTo', e.target.value)}
        style={{ width: 'auto', minWidth: '136px' }}
        aria-label="Filter to date"
        title="To date"
      />

      {/* Clear button */}
      {hasActiveFilters && (
        <button
          id="clear-filters-btn"
          className="btn btn-secondary btn-sm"
          onClick={actions.clearFilters}
        >
          ✕ Clear
        </button>
      )}
    </div>
  );
}
