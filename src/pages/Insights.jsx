import React from 'react';
import InsightsContent from '../components/insights/InsightsContent';

export default function Insights() {
  return (
    <div className="page-container animate-fade-in" id="insights-page">
      <div className="page-header">
        <h1>Insights</h1>
        <p>Understand your spending patterns and financial behavior</p>
      </div>
      <InsightsContent />
    </div>
  );
}
