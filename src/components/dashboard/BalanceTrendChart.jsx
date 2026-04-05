import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '12px 16px',
      boxShadow: 'var(--shadow-lg)',
      fontSize: '0.8rem',
      minWidth: '160px',
    }}>
      <p style={{ fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{label}</p>
      {payload.map(p => (
        <div key={p.dataKey} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', marginBottom: 4 }}>
          <span style={{ color: p.color, fontWeight: 500 }}>{p.name}</span>
          <strong style={{ color: 'var(--text-primary)' }}>{formatCurrency(p.value)}</strong>
        </div>
      ))}
    </div>
  );
};

export default function BalanceTrendChart() {
  const { state } = useApp();

  const data = useMemo(() => {
    const monthMap = {};
    state.transactions.forEach(tx => {
      const d = new Date(tx.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      if (!monthMap[key]) monthMap[key] = { key, label, income: 0, expense: 0 };
      if (tx.type === 'income') monthMap[key].income  += tx.amount;
      else                      monthMap[key].expense += tx.amount;
    });

    const sorted = Object.values(monthMap).sort((a, b) => a.key.localeCompare(b.key));
    let runningBalance = 0;
    return sorted.map(m => {
      runningBalance += m.income - m.expense;
      return {
        month: m.label,
        Income:   Math.round(m.income),
        Expenses: Math.round(m.expense),
        Balance:  Math.round(runningBalance),
      };
    });
  }, [state.transactions]);

  if (!data.length) {
    return (
      <div className="card">
        <div className="card-header">
          <span className="card-title">Balance Trend</span>
        </div>
        <div className="empty-state" style={{ padding: '40px' }}>
          <div className="empty-state-icon">📉</div>
          <p>No data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card animate-fade-in">
      <div className="card-header">
        <div>
          <div className="card-title">Balance Trend</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>Monthly overview</div>
        </div>
        <span style={{
          fontSize: '0.72rem',
          padding: '3px 10px',
          background: 'var(--accent-indigo-bg)',
          color: 'var(--accent-indigo-light)',
          borderRadius: 'var(--radius-full)',
          fontWeight: 600,
          border: '1px solid rgba(99,102,241,0.2)',
        }}>
          Last 12 mo
        </span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#10b981" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.01} />
            </linearGradient>
            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#f43f5e" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.01} />
            </linearGradient>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'var(--font-sans)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'var(--font-sans)' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
            width={44}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: '0.78rem', paddingTop: '12px', color: 'var(--text-secondary)' }}
          />
          <Area type="monotone" dataKey="Income"   stroke="#10b981" fill="url(#colorIncome)"  strokeWidth={2} dot={false} />
          <Area type="monotone" dataKey="Expenses" stroke="#f43f5e" fill="url(#colorExpense)" strokeWidth={2} dot={false} />
          <Area type="monotone" dataKey="Balance"  stroke="#6366f1" fill="url(#colorBalance)" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
