import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

export function ChartsSection({ data }) {
  return (
    <div className="charts-grid">
      {/* Line Chart — Revenue & Visitor Trend */}
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <div className="chart-title">📈 Growth Trend Analysis</div>
            <div className="chart-sub">Revenue ($) and Traffic over selected timeframe</div>
          </div>
          <div style={{ display: 'flex', gap: 12, fontSize: '0.78rem', fontWeight: 600 }}>
            <span style={{ color: '#E94560' }}>● Revenue</span>
            <span style={{ color: '#00F5D4' }}>● Visitors</span>
          </div>
        </div>

        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.lineChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="#64748B" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F3460',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10,
                  color: '#fff',
                  fontSize: 13,
                }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#E94560"
                strokeWidth={3}
                dot={{ r: 4, fill: '#E94560' }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="visitors"
                stroke="#00F5D4"
                strokeWidth={2}
                dot={{ r: 3, fill: '#00F5D4' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Donut / Pie Chart — Traffic Acquisition Channels */}
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <div className="chart-title">🎯 Traffic Acquisition</div>
            <div className="chart-sub">Lead source breakdown by channel</div>
          </div>
        </div>

        <div style={{ width: '100%', height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.trafficSources}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {data.trafficSources.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F3460',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10,
                  color: '#fff',
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
          {data.trafficSources.map((src, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: src.color }} />
              <span style={{ color: 'var(--text-2)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                {src.name} ({src.value}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
