import React from "react";
import { Routes, Route } from "react-router-dom";

// 1. FIX THE IMPORT PATHS BASED ON YOUR SIDEBAR
import Dashboard from "../pages/Dashboard.jsx"; // Note: No 'Dashboard/' folder
import Analytics from "../pages/Analytics.jsx";
import Library from "../pages/Library.jsx";
import Upload from "../pages/Upload.jsx";
import Login from "../pages/login.jsx";       // Note: lowercase 'l'
import Settings from "../pages/Settings.jsx"; // Note: No 'Settings/' folder

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/library" element={<Library />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
};

export default AppRoutes;