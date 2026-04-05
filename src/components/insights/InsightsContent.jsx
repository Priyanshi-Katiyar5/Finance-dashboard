import React, { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, Cell
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { CATEGORIES, formatCurrency } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-md)',
      fontSize: '0.8rem',
    }}>
      <p style={{ fontWeight: 600, marginBottom: 6, color: 'var(--text-primary)' }}>{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: <strong>{formatCurrency(p.value)}</strong>
        </p>
      ))}
    </div>
  );
};

export default function InsightsPage() {
  const { state } = useApp();

  const {
    topCategory,
    monthlyData,
    avgTransaction,
    biggestExpense,
    incomeExpenseRatio,
    categoryBreakdown,
  } = useMemo(() => {
    const txs = state.transactions;
    const expenses = txs.filter(t => t.type === 'expense');
    const incomes  = txs.filter(t => t.type === 'income');

    // --- Top spending category ---
    const catMap = {};
    expenses.forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });
    const topCat = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];

    // --- Monthly income vs expense ---
    const monthMap = {};
    txs.forEach(t => {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      if (!monthMap[key]) monthMap[key] = { key, label, Income: 0, Expenses: 0 };
      if (t.type === 'income')  monthMap[key].Income   += t.amount;
      else                      monthMap[key].Expenses += t.amount;
    });
    const monthlyData = Object.values(monthMap)
      .sort((a, b) => a.key.localeCompare(b.key))
      .map(m => ({ ...m, Income: Math.round(m.Income), Expenses: Math.round(m.Expenses) }));

    // --- Average transaction ---
    const avgTransaction = txs.length > 0 ? txs.reduce((s, t) => s + t.amount, 0) / txs.length : 0;

    // --- Biggest expense ---
    const biggestExpense = expenses.length > 0
      ? expenses.reduce((max, t) => t.amount > max.amount ? t : max, expenses[0])
      : null;

    // --- Income/Expense ratio ---
    const totalIncome  = incomes .reduce((s, t) => s + t.amount, 0);
    const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);
    const incomeExpenseRatio = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0;

    // --- Category breakdown for bar chart ---
    const categoryBreakdown = Object.entries(catMap)
      .map(([name, value]) => ({ name, value: Math.round(value) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 7);

    return { topCategory: topCat, monthlyData, avgTransaction, biggestExpense, incomeExpenseRatio, categoryBreakdown };
  }, [state.transactions]);

  // Current vs previous month comparison
  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonthKey = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;
  const currentMonth = monthlyData.find(m => m.key === currentMonthKey);
  const prevMonth    = monthlyData.find(m => m.key === prevMonthKey);

  const maxMonthlyAmount = monthlyData.length > 0
    ? Math.max(...monthlyData.map(m => Math.max(m.Income, m.Expenses)))
    : 1;

  return (
    <div className="animate-fade-in">
      {/* Key Insights Cards */}
      <div className="insights-grid">
        {/* Top Category */}
        <div className="insight-card" id="insight-top-category">
          <div className="insight-icon">🏆</div>
          <div className="insight-label">Highest Spending Category</div>
          <div className="insight-value">
            {topCategory
              ? `${CATEGORIES[topCategory[0]]?.icon || ''} ${topCategory[0]}`
              : '—'}
          </div>
          <div className="insight-sub">
            {topCategory ? formatCurrency(topCategory[1]) + ' total spent' : 'No data'}
          </div>
        </div>

        {/* Avg Transaction */}
        <div className="insight-card" id="insight-avg-transaction">
          <div className="insight-icon">📊</div>
          <div className="insight-label">Average Transaction</div>
          <div className="insight-value">{formatCurrency(avgTransaction)}</div>
          <div className="insight-sub">Per transaction average</div>
        </div>

        {/* Biggest Expense */}
        <div className="insight-card" id="insight-biggest-expense">
          <div className="insight-icon">💸</div>
          <div className="insight-label">Biggest Single Expense</div>
          <div className="insight-value">
            {biggestExpense ? formatCurrency(biggestExpense.amount) : '—'}
          </div>
          <div className="insight-sub">
            {biggestExpense ? biggestExpense.description : 'No expenses'}
          </div>
        </div>

        {/* Income/Expense Ratio */}
        <div className="insight-card" id="insight-spend-ratio">
          <div className="insight-icon">⚖️</div>
          <div className="insight-label">Spending Ratio</div>
          <div className="insight-value" style={{
            color: incomeExpenseRatio > 80 ? 'var(--accent-red)' : 'var(--accent-green)'
          }}>
            {incomeExpenseRatio.toFixed(1)}%
          </div>
          <div className="insight-sub">
            of income spent
            {incomeExpenseRatio > 80
              ? ' ⚠️ High spending!'
              : incomeExpenseRatio < 50
                ? ' ✅ Great savings!'
                : ' 👍 Moderate'}
          </div>
        </div>
      </div>

      {/* Month-over-Month Comparison */}
      <div className="month-comparison" id="month-comparison-section">
        <div className="card-header" style={{ marginBottom: 'var(--space-4)' }}>
          <span className="card-title">📅 Month-over-Month Comparison</span>
        </div>

        {currentMonth && prevMonth ? (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
              {[
                { label: 'Current Month', data: currentMonth, color: 'var(--accent-blue)' },
                { label: 'Previous Month', data: prevMonth,    color: 'var(--text-muted)' },
              ].map(({ label, data, color }) => (
                <div key={label}>
                  <div style={{ fontWeight: 600, marginBottom: 'var(--space-4)', color }}>
                    {label} <span style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.8rem' }}>({data.label})</span>
                  </div>
                  <div className="comparison-bars">
                    <div className="comparison-row">
                      <div className="comparison-label">Income</div>
                      <div className="comparison-bar-wrap">
                        <div
                          className="comparison-bar income"
                          style={{ width: `${(data.Income / maxMonthlyAmount) * 100}%` }}
                        />
                      </div>
                      <div className="comparison-amount amount-positive">{formatCurrency(data.Income)}</div>
                    </div>
                    <div className="comparison-row">
                      <div className="comparison-label">Expenses</div>
                      <div className="comparison-bar-wrap">
                        <div
                          className="comparison-bar expense"
                          style={{ width: `${(data.Expenses / maxMonthlyAmount) * 100}%` }}
                        />
                      </div>
                      <div className="comparison-amount amount-negative">{formatCurrency(data.Expenses)}</div>
                    </div>
                    <div className="comparison-row">
                      <div className="comparison-label">Net</div>
                      <div className="comparison-bar-wrap">
                        <div
                          className="comparison-bar"
                          style={{
                            width: `${Math.abs((data.Income - data.Expenses) / maxMonthlyAmount) * 100}%`,
                            background: data.Income >= data.Expenses ? 'var(--gradient-green)' : 'var(--gradient-red)',
                          }}
                        />
                      </div>
                      <div className={`comparison-amount ${data.Income >= data.Expenses ? 'amount-positive' : 'amount-negative'}`}>
                        {formatCurrency(Math.abs(data.Income - data.Expenses))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Change indicator */}
            {prevMonth.Expenses > 0 && (
              <div style={{
                marginTop: 'var(--space-5)',
                padding: 'var(--space-3) var(--space-4)',
                background: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.875rem',
                color: 'var(--text-secondary)',
              }}>
                {currentMonth.Expenses < prevMonth.Expenses
                  ? `✅ Spending is down ${((1 - currentMonth.Expenses / prevMonth.Expenses) * 100).toFixed(1)}% compared to last month!`
                  : `⚠️ Spending is up ${((currentMonth.Expenses / prevMonth.Expenses - 1) * 100).toFixed(1)}% compared to last month.`
                }
              </div>
            )}
          </div>
        ) : (
          <div className="empty-state" style={{ padding: '32px' }}>
            <div className="empty-state-icon">📅</div>
            <p>Need at least 2 months of data for comparison</p>
          </div>
        )}
      </div>

      {/* Charts grid */}
      <div className="charts-grid">
        {/* Monthly Bar Chart */}
        <div className="card animate-fade-in" id="monthly-bar-chart">
          <div className="card-header">
            <span className="card-title">📊 Monthly Overview</span>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false}
                tickFormatter={v => `$${(v/1000).toFixed(0)}k`} width={44} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }} />
              <Bar dataKey="Income"   fill="#3fb950" radius={[4, 4, 0, 0]} maxBarSize={36} />
              <Bar dataKey="Expenses" fill="#f85149" radius={[4, 4, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Spending Bar */}
        <div className="card animate-fade-in" id="category-bar-chart">
          <div className="card-header">
            <span className="card-title">🗂️ Category Spending</span>
          </div>
          {categoryBreakdown.length === 0 ? (
            <div className="empty-state" style={{ padding: '40px' }}>
              <p>No expense data</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={categoryBreakdown}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" horizontal={false} />
                <XAxis type="number" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false}
                  tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <YAxis type="category" dataKey="name" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" name="Spent" radius={[0, 4, 4, 0]} maxBarSize={22}>
                  {categoryBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={CATEGORIES[entry.name]?.color || '#58a6ff'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
