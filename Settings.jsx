import React, { useState, useEffect } from "react";
import "./Settings.css";

const Settings = () => {
  // 1. Initialize state with empty strings
  const [user, setUser] = useState({ name: "", email: "" });

  // 2. Load the stored data when the component mounts
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      // Parse the JSON string back into an object
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <div className="settings-page">
      <main className="settings-content">
        <h1>Settings</h1>
        
        <div className="profile-card">
          <div className="card-header">
            <h2>Profile</h2>
            <span className="status-badge">free</span>
          </div>

          <div className="input-group">
            <label>Display Name</label>
            {/* 3. Link value to the user state */}
            <input 
              type="text" 
              value={user.name} 
              onChange={(e) => setUser({ ...user, name: e.target.value })} 
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            {/* 4. Link value to the user state */}
            <input 
              type="email" 
              value={user.email} 
              disabled 
              className="disabled-input" 
            />
          </div>

          <div className="logout-section">
            <button className="logout-btn" onClick={() => {
              // 5. Clean up storage on logout
              localStorage.removeItem("user");
              window.location.href = "/login";
            }}>
              Logout 🚪
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;