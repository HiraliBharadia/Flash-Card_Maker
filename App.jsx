import React from "react";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import Navebar from "./components/Navebar/Navebar";
import AppRoutes from "./routes/AppRoutes";
import "./App.css";

const AppLayout = () => {
  const location = useLocation();

  // Hide Navbar on login and root page
  const isLoginPage = location.pathname === "/login" || location.pathname === "/";

  return (
    <div className="App">
      {!isLoginPage && <Navebar />}
      <main style={{ padding: "0px" }}>
        <AppRoutes />
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;