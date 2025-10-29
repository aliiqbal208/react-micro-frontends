import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import './styles.css';

function App() {
  // Use Redux selectors instead of local state
  const user = useSelector((state) => state.user.currentUser);
  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);
  const theme = useSelector((state) => state.theme.mode);
  
  const [stats, setStats] = useState({
    totalProducts: 127,
    activeOrders: 15,
    revenue: 45230,
    customers: 892
  });

  if (!isAuthenticated || !user) {
    return (
      <div className={`dashboard-container ${theme}`}>
        <div className="welcome-message">
          <h1>Welcome to Micro-Frontend POC</h1>
          <p>Please login to access the dashboard</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`dashboard-container ${theme}`}>
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, <strong>{user.username}</strong>!</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Total Products</h3>
            <p className="stat-value">{stats.totalProducts}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Active Orders</h3>
            <p className="stat-value">{stats.activeOrders}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Revenue</h3>
            <p className="stat-value">${stats.revenue.toLocaleString()}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Customers</h3>
            <p className="stat-value">{stats.customers}</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <a href="/products" className="action-btn">
            <span className="btn-icon">🛍️</span>
            View Products
          </a>
          <a href="/settings" className="action-btn">
            <span className="btn-icon">⚙️</span>
            Settings
          </a>
        </div>
      </div>

      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <span className="activity-icon">✅</span>
            <div className="activity-content">
              <p className="activity-title">New order received</p>
              <p className="activity-time">2 minutes ago</p>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">📝</span>
            <div className="activity-content">
              <p className="activity-title">Product catalog updated</p>
              <p className="activity-time">1 hour ago</p>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">👤</span>
            <div className="activity-content">
              <p className="activity-title">New customer registered</p>
              <p className="activity-time">3 hours ago</p>
            </div>
          </div>
        </div>
      </div>

      <div className="user-info-card">
        <h2>User Information</h2>
        <div className="info-row">
          <span className="info-label">User ID:</span>
          <span className="info-value">{user.id}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Username:</span>
          <span className="info-value">{user.username}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Email:</span>
          <span className="info-value">{user.email}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Role:</span>
          <span className="info-value">{user.role}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Login Time:</span>
          <span className="info-value">{new Date(user.loginTime).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

export default App;
