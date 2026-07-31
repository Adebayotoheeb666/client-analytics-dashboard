import React from 'react';
import { useStore } from '../store/useStore';
import { exportTransactionsToCSV } from '../utils/exportCsv';

export function DataTable({ transactions }) {
  const { userRole } = useStore();

  return (
    <div className="table-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">💳 Recent Client Invoices &amp; Revenue</div>
          <div className="chart-sub">Live billing activity and retainer payouts</div>
        </div>

        <button
          className="btn btn-outline btn-sm"
          onClick={() => exportTransactionsToCSV(transactions)}
        >
          📥 Export CSV
        </button>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Client Name</th>
              <th>Service Rendered</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              {userRole === 'admin' && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: 'var(--text-2)' }}>
                  {tx.id}
                </td>
                <td style={{ fontWeight: 600 }}>{tx.client}</td>
                <td style={{ color: 'var(--text-2)' }}>{tx.service}</td>
                <td style={{ fontWeight: 700, color: 'var(--text)' }}>{tx.amount}</td>
                <td>
                  <span className={`status-badge ${tx.status}`}>{tx.status}</span>
                </td>
                <td style={{ color: 'var(--text-2)', fontSize: '0.8rem' }}>{tx.date}</td>
                {userRole === 'admin' && (
                  <td>
                    <button
                      className="btn btn-outline btn-sm"
                      style={{ padding: '3px 8px', fontSize: '0.72rem' }}
                      onClick={() => alert(`Re-sending invoice receipt for ${tx.id} to ${tx.client}`)}
                    >
                      Resend Receipt
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
