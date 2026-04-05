import React from 'react';
import { useApp } from '../../context/AppContext';

const PAGE_META = {
  dashboard: { label: 'Dashboard', emoji: '📊' },
  transactions: { label: 'Transactions', emoji: '💳' },
  insights: { label: 'Insights', emoji: '📈' },
};

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const MenuIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

export default function Header({ currentPage, onBurgerClick }) {
  const { state, actions } = useApp();
  const meta = PAGE_META[currentPage] || PAGE_META.dashboard;

  const handleRoleChange = (e) => actions.setRole(e.target.value);

  return (
    <header className="header" style={{ position: 'relative' }}>
      <div className="header-left">
        <button className="burger-btn" onClick={onBurgerClick} aria-label="Toggle menu">
          <MenuIcon />
        </button>
        <div className="breadcrumb">
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Zorvyn</span>
          <span style={{ margin: '0 8px', color: 'var(--border)', fontSize: '0.75rem' }}>›</span>
          <span className="breadcrumb-page">{meta.label}</span>
        </div>
      </div>

      <div className="header-right">
        {/* Role Selector */}
        <div className="role-selector">
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Role</span>
          <select
            id="role-select"
            value={state.role}
            onChange={handleRoleChange}
            aria-label="Select role"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
          <span className={`role-badge ${state.role}`}>
            {state.role === 'admin' ? 'Admin' : 'Viewer'}
          </span>
        </div>

        {/* Theme Toggle */}
        <button
          className="theme-toggle"
          onClick={actions.toggleTheme}
          title={`Switch to ${state.theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-label="Toggle theme"
          id="theme-toggle-btn"
        >
          {state.theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  );
}
