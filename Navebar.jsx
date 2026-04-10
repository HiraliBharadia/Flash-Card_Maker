import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/flash-card.jpg"; 
import "./Navebar.css";

const Navebar = () => {
  return (
    <nav className="navbar">
      {/* LEFT SIDE: LOGO & NAME */}
      <div className="navbar-left">
        <Link to="/" className="logo-link">
          <img src={logo} alt="Flash-CardMaker" className="nav-logo-img" />
          <span className="brand-name">Flash-CardMaker</span>
        </Link>
      </div>

      {/* CENTER: NAV LINKS */}
      <div className="navbar-center">
        <Link to="/dashboard" className="nav-link">
          Dashboard <span className="nav-badge"></span>
        </Link>
        <Link to="/analytics" className="nav-link">Analytics</Link>
        <Link to="/library" className="nav-link">Library</Link>
        <Link to="/upload" className="nav-link">Upload</Link>
      </div>

      {/* RIGHT SIDE: SETTINGS ICON */}
      <div className="navbar-right">
        <Link to="/settings" className="settings-link">
          <button className="settings-border-btn">
            ⚙️
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default Navebar;