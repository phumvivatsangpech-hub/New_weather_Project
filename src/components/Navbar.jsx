import React from 'react';

function Navbar() {
  // Get current path for active state
  const path = window.location.pathname;
  const isActive = (p) => path === p ? "nav-item active" : "nav-item";

  return (
    <nav className="bottom-nav">
      <a href="/" className={isActive("/")}>
        <span className="nav-item-icon">🌤️</span>
        <small>Now</small>
      </a>
      <a href="/hourly" className={isActive("/hourly")}>
        <span className="nav-item-icon">📈</span>
        <small>Hourly</small>
      </a>
      <a href="/daily" className={isActive("/daily")}>
        <span className="nav-item-icon">📅</span>
        <small>Daily</small>
      </a>
      <a href="/settings" className={isActive("/settings")}>
        <span className="nav-item-icon">⚙️</span>
        <small>Settings</small>
      </a>
    </nav>
  );
}

export default Navbar;