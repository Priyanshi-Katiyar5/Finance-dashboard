import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES, formatCurrency, formatDateShort } from '../../data/mockData';

function TransactionIcon({ category }) {
  const cat = CATEGORIES[category] || CATEGORIES['Shopping'];
  return (
    <div
      className="recent-tx-icon"
      style={{ background: cat.bg }}
    >
      {cat.icon}
    </div>
  );
}

export default function RecentTransactions({ onViewAll }) {
  const { state } = useApp();

  const recent = useMemo(() => {
    return [...state.transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 6);
  }, [state.transactions]);

  return (
    <div className="card animate-fade-in">
      <div className="card-header">
        <span className="card-title">🕐 Recent Transactions</span>
        <button className="btn btn-ghost btn-sm" onClick={onViewAll} id="view-all-btn">
          View all →
        </button>
      </div>

      {!recent.length ? (
        <div className="empty-state" style={{ padding: '32px' }}>
          <div className="empty-state-icon">📭</div>
          <h3>No transactions yet</h3>
          <p>Add your first transaction to get started</p>
        </div>
      ) : (
        <div>
          {recent.map(tx => (
            <div key={tx.id} className="recent-tx-item">
              <TransactionIcon category={tx.category} />
              <div className="recent-tx-info">
                <div className="recent-tx-name">{tx.description}</div>
                <div className="recent-tx-date">
                  {formatDateShort(tx.date)} · {tx.category}
                </div>
              </div>
              <div
                className={`recent-tx-amount ${tx.type === 'income' ? 'amount-positive' : 'amount-negative'}`}
              >
                {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
