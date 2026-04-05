import React from 'react';
import SummaryCards from '../components/dashboard/SummaryCards';
import BalanceTrendChart from '../components/dashboard/BalanceTrendChart';
import SpendingBreakdownChart from '../components/dashboard/SpendingBreakdownChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';

export default function Dashboard({ onNavigate }) {
  return (
    <div className="page-container animate-fade-in" id="dashboard-page">
      <div className="page-header">
        <h1>Dashboard Overview</h1>
        <p>Your financial snapshot at a glance</p>
      </div>

      <SummaryCards />

      <div className="charts-grid">
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>

      <div className="dashboard-bottom">
        <RecentTransactions onViewAll={() => onNavigate('transactions')} />
      </div>
    </div>
  );
}
