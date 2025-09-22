import React from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  return (
    <div className="page-center">
      <div className="card small-card">
        <h2>Reset password</h2>
        <p>Enter your email or phone to receive reset instructions (demo).</p>
        <input className="input" placeholder="Email or phone" />
        <div style={{ marginTop: 12 }}>
          <Link className="btn" to="/">Send Reset Link</Link>
        </div>
      </div>
    </div>
  );
}