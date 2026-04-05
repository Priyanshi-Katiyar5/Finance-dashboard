import React from 'react';
import TransactionTable from '../components/transactions/TransactionTable';
import { useApp } from '../context/AppContext';

export default function Transactions() {
  const { state } = useApp();
  const isAdmin = state.role === 'admin';

  return (
    <div className="page-container animate-fade-in" id="transactions-page">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h1>Transactions</h1>
            <p>
              {isAdmin
                ? 'Manage and track all your financial transactions'
                : 'Browse and filter your financial activity'}
            </p>
          </div>
          {!isAdmin && (
            <span
              style={{
                fontSize: '0.75rem',
                padding: '4px 12px',
                background: 'var(--accent-blue-bg)',
                color: 'var(--accent-blue)',
                borderRadius: 'var(--radius-full)',
                border: '1px solid rgba(88,166,255,0.2)',
                fontWeight: 500,
              }}
            >
              👁️ Viewer Mode — Read Only
            </span>
          )}
        </div>
      </div>

      <TransactionTable />
    </div>
  );
}
