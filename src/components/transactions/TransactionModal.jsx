import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES, INCOME_CATEGORIES } from '../../data/mockData';

const DEFAULT_FORM = {
  description: '',
  amount: '',
  category: 'Food & Dining',
  type: 'expense',
  date: new Date().toISOString().split('T')[0],
};

// Generate a unique ID for new transactions
const generateId = () => `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

export default function TransactionModal({ editData, onClose }) {
  const { actions } = useApp();
  const isEdit = Boolean(editData);

  const [form, setForm] = useState(
    isEdit
      ? { ...editData, amount: String(editData.amount) }
      : DEFAULT_FORM
  );
  const [errors, setErrors] = useState({});

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: '' }));

    // Auto-set type when category changes
    if (key === 'category') {
      setForm(f => ({
        ...f,
        category: val,
        type: INCOME_CATEGORIES.includes(val) ? 'income' : 'expense',
      }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      errs.amount = 'Enter a valid positive amount';
    if (!form.date) errs.date = 'Date is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const tx = {
      ...(isEdit ? editData : {}),
      id: isEdit ? editData.id : generateId(),
      description: form.description.trim(),
      amount: parseFloat(form.amount),
      category: form.category,
      type: form.type,
      date: form.date,
    };

    if (isEdit) actions.editTransaction(tx);
    else        actions.addTransaction(tx);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 className="modal-title" id="modal-title">
            {isEdit ? '✏️ Edit Transaction' : '➕ Add Transaction'}
          </h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose} aria-label="Close modal" id="close-modal-btn">
            ✕
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} id="transaction-form">
          {/* Description */}
          <div className="form-group">
            <label className="form-label" htmlFor="tx-description">Description *</label>
            <input
              id="tx-description"
              type="text"
              placeholder="e.g. Grocery Shopping"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              maxLength={80}
            />
            {errors.description && (
              <span style={{ color: 'var(--accent-red)', fontSize: '0.75rem' }}>{errors.description}</span>
            )}
          </div>

          {/* Amount & Date */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="tx-amount">Amount (USD) *</label>
              <input
                id="tx-amount"
                type="number"
                placeholder="0.00"
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={e => set('amount', e.target.value)}
              />
              {errors.amount && (
                <span style={{ color: 'var(--accent-red)', fontSize: '0.75rem' }}>{errors.amount}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="tx-date">Date *</label>
              <input
                id="tx-date"
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
              />
              {errors.date && (
                <span style={{ color: 'var(--accent-red)', fontSize: '0.75rem' }}>{errors.date}</span>
              )}
            </div>
          </div>

          {/* Category & Type */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="tx-category">Category</label>
              <select
                id="tx-category"
                value={form.category}
                onChange={e => set('category', e.target.value)}
              >
                {Object.keys(CATEGORIES).map(cat => (
                  <option key={cat} value={cat}>
                    {CATEGORIES[cat].icon} {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="tx-type">Type</label>
              <select
                id="tx-type"
                value={form.type}
                onChange={e => set('type', e.target.value)}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} id="cancel-modal-btn">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" id="submit-tx-btn">
              {isEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
