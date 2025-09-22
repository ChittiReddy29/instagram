import React from "react";
import { Link } from "react-router-dom";

export default function FacebookLogin() {
  return (
    <div className="page-center">
      <div className="card small-card">
        <h2>Log in with Facebook</h2>
   
        <Link to="/" className="btn">Back to Login</Link>
      </div>
    </div>
  );
}