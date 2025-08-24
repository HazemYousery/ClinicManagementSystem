// src/components/Header.js
import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">🏥 Clinic Management System</h1>
        <div className="header-actions">
          <span className="welcome-text">Welcome, Admin</span>
          <button className="logout-btn">Logout</button>
        </div>
      </div>
    </header>
  );
};

export default Header;