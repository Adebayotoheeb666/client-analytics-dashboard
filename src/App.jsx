import React from 'react';
import { useStore } from './store/useStore';
import { MetricCard } from './components/MetricCard';
import { ChartsSection } from './components/ChartsSection';
import { DataTable } from './components/DataTable';
import { LoginModal } from './components/LoginModal';
import { exportDashboardToPDF } from './utils/exportPdf';

export default function App() {
  const {
    dateRange,
    setDateRange,
    userRole,
    setUserRole,
    setIsAuthenticated,
    isExporting,
    setIsExporting,
    getCurrentData,
  } = useStore();

  const data = getCurrentData();

  const handleExportPDF = async () => {
    setIsExporting(true);
    await exportDashboardToPDF('dashboard-content');
    setIsExporting(false);
  };

  return (
    <div className="app-container">
      {/* ── Login Modal ── */}
      <LoginModal />

      {/* ── Header Nav ── */}
      <nav className="nav">
        <a href="#" className="brand-logo">
          <div className="brand-badge">⚡</div>
          Pulse <span style={{ color: 'var(--accent)' }}>Analytics</span>
        </a>

        <div className="nav-actions">
          {/* Role Switcher Pill */}
          <div className="role-pill-group">
            <span style={{ color: 'var(--text-3)' }}>Role:</span>
            <button
              className={`role-btn ${userRole === 'admin' ? 'active-admin' : ''}`}
              onClick={() => setUserRole('admin')}
            >
              👑 Admin
            </button>
            <button
              className={`role-btn ${userRole === 'viewer' ? 'active-viewer' : ''}`}
              onClick={() => setUserRole('viewer')}
            >
              👁️ Client Viewer
            </button>
          </div>

          <button className="btn btn-outline" onClick={handleExportPDF} disabled={isExporting}>
            {isExporting ? 'Generating PDF...' : '📄 Export Branded PDF'}
          </button>

          <button
            className="btn btn-outline btn-sm"
            onClick={() => setIsAuthenticated(false)}
            title="Lock Portal"
          >
            🔒 Sign Out
          </button>
        </div>
      </nav>

      {/* ── Dashboard Filter Bar ── */}
      <div className="filter-bar">
        <div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Client Performance Portal
          </h1>
          <p style={{ color: 'var(--text-2)', fontSize: '0.85rem', marginTop: 2 }}>
            Viewing report as <strong>{userRole.toUpperCase()}</strong> · Data auto-syncs every 5 mins
          </p>
        </div>

        {/* Date Range Picker */}
        <div className="date-pill-group">
          <button
            className={`date-btn ${dateRange === '7d' ? 'active' : ''}`}
            onClick={() => setDateRange('7d')}
          >
            Last 7 Days
          </button>
          <button
            className={`date-btn ${dateRange === '30d' ? 'active' : ''}`}
            onClick={() => setDateRange('30d')}
          >
            Last 30 Days
          </button>
          <button
            className={`date-btn ${dateRange === '90d' ? 'active' : ''}`}
            onClick={() => setDateRange('90d')}
          >
            Last Quarter
          </button>
        </div>
      </div>

      {/* ── Main Dashboard Printable Area ── */}
      <div id="dashboard-content" style={{ padding: '4px' }}>
        {/* KPI Cards Grid */}
        <div className="kpi-grid">
          <MetricCard
            label="Total Revenue"
            value={data.kpis.revenue}
            change={data.kpis.revenueChange}
            isUp={data.kpis.revenueUp}
            icon="💰"
          />
          <MetricCard
            label="Total Visitors"
            value={data.kpis.visitors}
            change={data.kpis.visitorsChange}
            isUp={data.kpis.visitorsUp}
            icon="👥"
          />
          <MetricCard
            label="Qualified Leads"
            value={data.kpis.leads}
            change={data.kpis.leadsChange}
            isUp={data.kpis.leadsUp}
            icon="🎯"
          />
          <MetricCard
            label="Conversion Rate"
            value={data.kpis.conversionRate}
            change={data.kpis.conversionChange}
            isUp={data.kpis.conversionUp}
            icon="⚡"
          />
        </div>

        {/* Charts Section */}
        <ChartsSection data={data} />

        {/* Recent Transactions Table */}
        <DataTable transactions={data.transactions} />
      </div>

      {/* ── Footer ── */}
      <footer className="footer">
        <p>Pulse Analytics — Client Dashboard &amp; Portal Template · Built with ⚡ vibe-coding · &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
