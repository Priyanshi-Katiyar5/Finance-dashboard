import React, { useMemo } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { CATEGORIES, formatCurrency } from '../../data/mockData';

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.06) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      fontSize={10} fontWeight={700} style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
      {(percent * 100).toFixed(0)}%
    </text>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  const cat = CATEGORIES[name];
  return (
    <div style={{
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '12px 16px',
      boxShadow: 'var(--shadow-lg)',
      fontSize: '0.8rem',
    }}>
      <p style={{ fontWeight: 700, marginBottom: 4, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
        {cat?.icon} {name}
      </p>
      <p style={{ color: 'var(--accent-indigo-light)', fontWeight: 600 }}>{formatCurrency(value)}</p>
    </div>
  );
};

export default function SpendingBreakdownChart() {
  const { state } = useApp();

  const data = useMemo(() => {
    const catMap = {};
    state.transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        catMap[t.category] = (catMap[t.category] || 0) + t.amount;
      });
    return Object.entries(catMap)
      .map(([name, value]) => ({ name, value: Math.round(value) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [state.transactions]);

  if (!data.length) {
    return (
      <div className="card">
        <div className="card-header">
          <span className="card-title">Spending Breakdown</span>
        </div>
        <div className="empty-state" style={{ padding: '40px' }}>
          <div className="empty-state-icon">🍩</div>
          <p>No expense data</p>
        </div>
      </div>
    );
  }

  const colors = data.map(d => CATEGORIES[d.name]?.color || '#6366f1');

  return (
    <div className="card animate-fade-in">
      <div className="card-header">
        <div>
          <div className="card-title">Spending Breakdown</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>By category</div>
        </div>
        <span style={{
          fontSize: '0.72rem',
          padding: '3px 10px',
          background: 'var(--accent-violet-bg)',
          color: 'var(--accent-violet)',
          borderRadius: 'var(--radius-full)',
          fontWeight: 600,
          border: '1px solid rgba(139,92,246,0.2)',
        }}>
          {data.length} categories
        </span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="48%"
            outerRadius={98}
            innerRadius={58}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
            strokeWidth={2}
            stroke="var(--bg-card)"
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => {
              const cat = CATEGORIES[value];
              return <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{cat?.icon} {value}</span>;
            }}
            wrapperStyle={{ paddingTop: 10 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
