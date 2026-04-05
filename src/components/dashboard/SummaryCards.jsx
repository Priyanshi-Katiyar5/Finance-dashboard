import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../data/mockData';

/* Inline SVG icons for a premium look */
const CardIcons = {
  balance: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2"/>
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
      <line x1="12" y1="12" x2="12" y2="16"/>
      <line x1="10" y1="14" x2="14" y2="14"/>
    </svg>
  ),
  income: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
      <polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
  expense: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
      <polyline points="17 18 23 18 23 12"/>
    </svg>
  ),
  savings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 11 4.5c0 1.29.5 2.5 1.28 3.43"/>
      <path d="M5 10a5 5 0 1 0 10 0A5 5 0 0 0 5 10z"/>
      <path d="M8 14v3a2 2 0 0 0 2 2h4"/>
      <line x1="12" y1="19" x2="12" y2="22"/>
    </svg>
  ),
};

/* Tiny SVG sparkline — just decor */
function Sparkline({ variant }) {
  const paths = {
    blue:   'M0,20 C5,18 10,10 20,12 C30,14 35,6 50,8 C65,10 70,5 80,3',
    green:  'M0,18 C10,16 20,22 30,14 C40,6 50,10 60,6 C70,2 75,8 80,4',
    red:    'M0,5 C10,8 20,4 30,10 C40,16 50,12 60,18 C70,22 75,16 80,20',
    purple: 'M0,15 C10,12 20,18 30,10 C40,2 50,14 60,8 C70,4 75,10 80,6',
  };
  const colors = {
    blue: 'var(--accent-indigo-light)',
    green: 'var(--accent-green-light)',
    red: 'var(--accent-red-light)',
    purple: 'var(--accent-violet)',
  };
  return (
    <svg
      width="80"
      height="24"
      viewBox="0 0 80 24"
      fill="none"
      style={{ display: 'block', opacity: 0.4 }}
    >
      <path
        d={paths[variant] || paths.blue}
        stroke={colors[variant] || colors.blue}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function AnimatedValue({ value }) {
  return (
    <span className="animate-count-up">
      {formatCurrency(Math.abs(value))}
    </span>
  );
}

export default function SummaryCards() {
  const { state } = useApp();

  const stats = useMemo(() => {
    const income  = state.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = state.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = income - expense;
    const savingsRate = income > 0 ? ((income - expense) / income * 100) : 0;

    const now = new Date();
    const thisMonth = state.transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonth = state.transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === lastMonthDate.getMonth() && d.getFullYear() === lastMonthDate.getFullYear();
    });

    const thisMonthExpense = thisMonth.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const lastMonthExpense = lastMonth.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const expenseChange = lastMonthExpense > 0
      ? ((thisMonthExpense - lastMonthExpense) / lastMonthExpense * 100) : 0;

    const thisMonthIncome = thisMonth.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const lastMonthIncome = lastMonth.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const incomeChange = lastMonthIncome > 0
      ? ((thisMonthIncome - lastMonthIncome) / lastMonthIncome * 100) : 0;

    return { income, expense, balance, savingsRate, expenseChange, incomeChange };
  }, [state.transactions]);

  const cards = [
    {
      id: 'balance',
      label: 'Total Balance',
      value: stats.balance,
      icon: CardIcons.balance,
      variant: 'blue',
      change: null,
      sub: 'All-time net',
    },
    {
      id: 'income',
      label: 'Total Income',
      value: stats.income,
      icon: CardIcons.income,
      variant: 'green',
      change: stats.incomeChange,
      sub: 'vs last month',
    },
    {
      id: 'expenses',
      label: 'Total Expenses',
      value: stats.expense,
      icon: CardIcons.expense,
      variant: 'red',
      change: stats.expenseChange,
      changeInverse: true,
      sub: 'vs last month',
    },
    {
      id: 'savings',
      label: 'Savings Rate',
      value: null,
      rawValue: stats.savingsRate.toFixed(1) + '%',
      icon: CardIcons.savings,
      variant: 'purple',
      change: null,
      sub: 'of total income',
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map(card => {
        const isPositiveChange = card.changeInverse
          ? card.change <= 0
          : card.change > 0;
        const arrow = card.change > 0 ? '↑' : '↓';

        return (
          <div key={card.id} className={`summary-card ${card.variant}`} id={`summary-card-${card.id}`}>
            {/* Top row: icon + sparkline */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)', position: 'relative', zIndex: 1 }}>
              <div className={`summary-card-icon ${card.variant}`}>
                {card.icon}
              </div>
              <Sparkline variant={card.variant} />
            </div>

            <div className="summary-card-label" style={{ position: 'relative', zIndex: 1 }}>{card.label}</div>

            <div className="summary-card-value">
              {card.rawValue
                ? <span className="animate-count-up">{card.rawValue}</span>
                : <AnimatedValue value={card.value} />
              }
            </div>

            <div className="summary-card-change">
              {card.change !== null ? (
                <span className={isPositiveChange ? 'change-positive' : 'change-negative'}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: '16px', height: '16px', borderRadius: '4px',
                    background: isPositiveChange ? 'var(--accent-green-bg)' : 'var(--accent-red-bg)',
                    fontSize: '0.65rem', marginRight: '4px',
                  }}>
                    {arrow}
                  </span>
                  {Math.abs(card.change).toFixed(1)}% {card.sub}
                </span>
              ) : (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{card.sub}</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
