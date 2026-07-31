import React from 'react';

export function MetricCard({ label, value, change, isUp, icon }) {
  return (
    <div className="kpi-card">
      <div className="kpi-top">
        <span className="kpi-label">{label}</span>
        <div className="kpi-icon">{icon}</div>
      </div>
      <div className="kpi-value">{value}</div>
      <div className={`kpi-change ${isUp ? 'up' : 'down'}`}>
        <span>{isUp ? '▲' : '▼'}</span>
        <span>{change} vs prev period</span>
      </div>
    </div>
  );
}
