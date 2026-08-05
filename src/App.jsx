import React, { useState, useEffect } from 'react';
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

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';
  const data = getCurrentData();
  const [liveMetrics, setLiveMetrics] = useState(null);
  const [stripeMetrics, setStripeMetrics] = useState(null);
  const [analyticsStatus, setAnalyticsStatus] = useState('Live sync enabled');
  const [isLiveLoading, setIsLiveLoading] = useState(false);

  const rangeMap = {
    '7d': ['7daysAgo', 'today'],
    '30d': ['30daysAgo', 'today'],
    '90d': ['90daysAgo', 'today'],
  };
  const [startDate, endDate] = rangeMap[dateRange] || rangeMap['7d'];

  useEffect(() => {
    let active = true;
    const loadAnalytics = async () => {
      setIsLiveLoading(true);
      setAnalyticsStatus('Syncing live metrics from backend...');

      try {
        const [ga4Res, stripeRes] = await Promise.all([
          fetch(`${BACKEND_URL}/api/analytics/ga4?startDate=${startDate}&endDate=${endDate}`),
          fetch(`${BACKEND_URL}/api/analytics/stripe`),
        ]);

        const ga4Data = await ga4Res.json();
        const stripeData = await stripeRes.json();

        if (!active) return;

        if (ga4Data.ok) {
          setLiveMetrics(ga4Data);
        }
        if (stripeData.ok) {
          setStripeMetrics(stripeData);
        }

        setAnalyticsStatus(
          `Live data ${ga4Data.ok ? 'connected' : 'unavailable'} · Stripe ${stripeData.ok ? 'connected' : 'demo'}`
        );
      } catch (err) {
        console.warn('[Analytics] live sync failed:', err);
        if (!active) return;
        setAnalyticsStatus('Live analytics unavailable — using demo metrics.');
      } finally {
        if (active) setIsLiveLoading(false);
      }
    };

    loadAnalytics();
    return () => {
      active = false;
    };
  }, [BACKEND_URL, startDate, endDate]);

  const effectiveData = {
    ...data,
    kpis: {
      revenue: stripeMetrics?.totalRevenue || data.kpis.revenue,
      revenueChange: data.kpis.revenueChange,
      revenueUp: true,
      visitors: liveMetrics?.totals?.sessions
        ? liveMetrics.totals.sessions.toLocaleString()
        : data.kpis.visitors,
      visitorsChange: data.kpis.visitorsChange,
      visitorsUp: true,
      leads: liveMetrics?.totals?.conversions
        ? liveMetrics.totals.conversions
        : data.kpis.leads,
      leadsChange: data.kpis.leadsChange,
      leadsUp: true,
      conversionRate: data.kpis.conversionRate,
      conversionChange: data.kpis.conversionChange,
      conversionUp: true,
    },
    transactions: stripeMetrics?.transactions || data.transactions,
    liveSource: `${liveMetrics?.source || 'demo GA4'} · ${stripeMetrics?.source || 'demo Stripe'}`,
  };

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
          <p style={{ color: 'var(--text-3)', fontSize: '0.82rem', marginTop: 6 }}>
            {isLiveLoading ? 'Loading live backend analytics…' : analyticsStatus}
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
