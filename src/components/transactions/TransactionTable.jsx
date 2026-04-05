import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES, formatCurrency, formatDate } from '../../data/mockData';
import TransactionFilters from './TransactionFilters';
import TransactionModal from './TransactionModal';

function CategoryBadge({ category }) {
  const cat = CATEGORIES[category] || { icon: '💼', color: '#8b949e', bg: 'rgba(139,148,158,0.1)' };
  return (
    <span className="cat-badge" style={{ background: cat.bg, color: cat.color }}>
      {cat.icon} {category}
    </span>
  );
}

function SortHeader({ label, field, sortBy, sortOrder, onSort }) {
  const isActive = sortBy === field;
  return (
    <th
      className={`sortable ${isActive ? `sort-${sortOrder}` : ''}`}
      onClick={() => onSort(field)}
      id={`sort-${field}`}
    >
      {label}
    </th>
  );
}

// Export to CSV
function exportToCSV(transactions) {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map(t => [
    t.date, t.description, t.category, t.type, t.amount.toFixed(2),
  ]);
  const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `fintrack_transactions_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function TransactionTable() {
  const { state, actions } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const { filters, role } = state;
  const isAdmin = role === 'admin';

  // Sort handler
  const handleSort = (field) => {
    if (filters.sortBy === field) {
      actions.setFilter({ sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' });
    } else {
      actions.setFilter({ sortBy: field, sortOrder: 'desc' });
    }
  };

  // Filtered & sorted transactions
  const filteredTx = useMemo(() => {
    let result = [...state.transactions];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }
    if (filters.type !== 'all') result = result.filter(t => t.type === filters.type);
    if (filters.category !== 'all') result = result.filter(t => t.category === filters.category);
    if (filters.dateFrom) result = result.filter(t => t.date >= filters.dateFrom);
    if (filters.dateTo)   result = result.filter(t => t.date <= filters.dateTo);

    result.sort((a, b) => {
      let cmp = 0;
      if (filters.sortBy === 'amount') cmp = a.amount - b.amount;
      else cmp = new Date(a.date) - new Date(b.date);
      return filters.sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [state.transactions, filters]);

  const totalIncome  = filteredTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = filteredTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  const handleEdit = (tx) => { setEditData(tx); setModalOpen(true); };
  const handleDelete = (id) => setDeleteId(id);
  const confirmDelete = () => { actions.deleteTransaction(deleteId); setDeleteId(null); };
  const closeModal = () => { setModalOpen(false); setEditData(null); };

  return (
    <div>
      <TransactionFilters />

      {/* Toolbar */}
      <div className="toolbar">
        <div className="stats-row" style={{ margin: 0 }}>
          <div className="stat-chip">
            <span>Showing</span>
            <strong>{filteredTx.length}</strong>
            <span>transactions</span>
          </div>
          <div className="stat-chip">
            <span style={{ color: 'var(--accent-green)' }}>↑</span>
            <strong style={{ color: 'var(--accent-green)' }}>{formatCurrency(totalIncome)}</strong>
          </div>
          <div className="stat-chip">
            <span style={{ color: 'var(--accent-red)' }}>↓</span>
            <strong style={{ color: 'var(--accent-red)' }}>{formatCurrency(totalExpense)}</strong>
          </div>
        </div>
        <div className="toolbar-actions">
          <button
            id="export-csv-btn"
            className="btn btn-secondary btn-sm"
            onClick={() => exportToCSV(filteredTx)}
            title="Export filtered transactions to CSV"
          >
            📁 Export CSV
          </button>
          {isAdmin && (
            <button
              id="add-transaction-btn"
              className="btn btn-primary btn-sm"
              onClick={() => setModalOpen(true)}
            >
              ➕ Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        {filteredTx.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No transactions found</h3>
            <p>Try adjusting your filters or search query</p>
          </div>
        ) : (
          <table id="transactions-table" aria-label="Transactions table">
            <thead>
              <tr>
                <SortHeader label="Date"     field="date"   sortBy={filters.sortBy} sortOrder={filters.sortOrder} onSort={handleSort} />
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <SortHeader label="Amount"   field="amount" sortBy={filters.sortBy} sortOrder={filters.sortOrder} onSort={handleSort} />
                {isAdmin && <th style={{ width: '80px' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTx.map(tx => (
                <tr key={tx.id} id={`tx-row-${tx.id}`}>
                  <td style={{ color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                    {formatDate(tx.date)}
                  </td>
                  <td style={{ fontWeight: 500 }}>{tx.description}</td>
                  <td><CategoryBadge category={tx.category} /></td>
                  <td>
                    <span className={`badge badge-${tx.type}`}>
                      {tx.type === 'income' ? '↑' : '↓'} {tx.type}
                    </span>
                  </td>
                  <td className={tx.type === 'income' ? 'amount-positive' : 'amount-negative'}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  {isAdmin && (
                    <td>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          className="btn btn-ghost btn-icon btn-sm"
                          onClick={() => handleEdit(tx)}
                          title="Edit"
                          id={`edit-tx-${tx.id}`}
                        >
                          ✏️
                        </button>
                        <button
                          className="btn btn-danger btn-icon btn-sm"
                          onClick={() => handleDelete(tx.id)}
                          title="Delete"
                          id={`delete-tx-${tx.id}`}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <TransactionModal editData={editData} onClose={closeModal} />
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setDeleteId(null)}>
          <div className="modal" style={{ maxWidth: '380px' }}>
            <div className="modal-header">
              <h2 className="modal-title">🗑️ Confirm Delete</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-5)' }}>
              Are you sure you want to delete this transaction? This action cannot be undone.
            </p>
            <div className="modal-actions" style={{ marginTop: 0, paddingTop: 0, border: 'none' }}>
              <button className="btn btn-secondary" onClick={() => setDeleteId(null)} id="cancel-delete-btn">
                Cancel
              </button>
              <button className="btn btn-danger" onClick={confirmDelete} id="confirm-delete-btn">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
