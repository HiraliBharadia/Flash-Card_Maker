import React from "react";
import "./Analytics.css";

const Analytics = () => {

  // ✅ Later replace these with real DB data
  const stats = [
    { label: "Total Cards", value: "1,284", icon: "🃏" },
    { label: "Mastery Level", value: "82%", icon: "🏆" },
    { label: "Study Streak", value: "12 Days", icon: "🔥" },
    { label: "Time Studied", value: "24h 15m", icon: "⏱️" },
  ];

  // ✅ Later replace with real weekly data from DB
  const weekData = [
    { day: "Mon", cards: 40 },
    { day: "Tue", cards: 70 },
    { day: "Wed", cards: 45 },
    { day: "Thu", cards: 90 },
    { day: "Fri", cards: 65 },
    { day: "Sat", cards: 30 },
    { day: "Sun", cards: 50 },
  ];

  return (
    <div className="an-page">

      {/* Header */}
      <div className="an-header">
        <h1>Analytics</h1>
        <p>Track your learning progress</p>
      </div>

      {/* Stat Cards */}
      <div className="an-stats">
        {stats.map((s, i) => (
          <div className="an-stat" key={i}>
            <span className="an-stat-icon">{s.icon}</span>
            <span className="an-stat-value">{s.value}</span>
            <span className="an-stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Weekly Chart */}
      <div className="an-card">
        <h3>Weekly Activity</h3>
        <div className="an-bars">
          {weekData.map((d, i) => (
            <div className="an-bar-wrap" key={i}>
              <span className="an-bar-num">{d.cards}</span>
              <div className="an-bar" style={{ height: `${d.cards}%` }}></div>
              <span className="an-bar-day">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Analytics;
