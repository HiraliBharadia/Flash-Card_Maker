import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";
import logo from "../assets/flash-card.jpg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await res.json();

      if (data.message === "Login successful") {
        localStorage.setItem("token", data.token);             // ✅ ADDED
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/dashboard");

      } else {
        alert(data.message);
      }

    } catch (error) {
      console.log("Login error:", error);
      alert("Server error. Try again.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo-box">
            <img src={logo} alt="logo" className="login-logo-img" />
          </div>
          <h1>Welcome Back</h1>
          <p>Login to your Flash-CardMaker account</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="login-options">
            <label><input type="checkbox" /> Remember me</label>
            <a href="#forgot">Forgot Password?</a>
          </div>

          <button type="submit" className="login-submit-btn">
            Login
          </button>
        </form>

        <p className="signup-link">
          Don't have an account? <a href="#signup">Create one for free</a>
        </p>
      </div>
    </div>
  );
};

export default Login;