import React from "react";
import "./App.css";

const Login = () => {
  return (
    <div className="app">
      <div className="login-card">
        <h2>Sign in with email</h2>

        <div className="input-group">
          <span className="icon">📧</span>
          <input type="email" placeholder="Enter your email" />
        </div>

        <div className="input-group">
          <span className="icon">🔒</span>
          <input type="password" placeholder="Enter your password" />
          <span className="eye">👁</span>
        </div>

        <div className="forgot">
          <a href="#">Forgot password?</a>
        </div>

        <button className="login-btn">Get Started</button>
      </div>
    </div>
  );
};

export default Login;
