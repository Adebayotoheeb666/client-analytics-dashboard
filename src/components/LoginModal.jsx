import React, { useState } from 'react';
import { useStore } from '../store/useStore';

export function LoginModal() {
  const { isAuthenticated, setIsAuthenticated } = useStore();
  const [email, setEmail] = useState('demo@client.com');
  const [password, setPassword] = useState('password');

  if (isAuthenticated) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setIsAuthenticated(true);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="login-card">
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="brand-badge" style={{ margin: '0 auto 14px', width: 44, height: 44, fontSize: '1.2rem' }}>
            ⚡
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Pulse Analytics Portal
          </h2>
          <p style={{ color: 'var(--text-2)', fontSize: '0.88rem', marginTop: 4 }}>
            Sign in with pre-filled demo credentials
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group" style={{ marginBottom: 24 }}>
            <label className="input-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-accent" style={{ width: '100%', padding: '12px' }}>
            🔐 Access Client Portal →
          </button>
        </form>

        <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', textAlign: 'center', marginTop: 20 }}>
          Zero setup friction. Pre-configured with client reporting role.
        </p>
      </div>
    </div>
  );
}
