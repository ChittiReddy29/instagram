import React from "react";
import { Link } from "react-router-dom";

export default function AppStore() {
  return (
    <div className="page-center">
      <div className="card small-card">
        <h2>App Store</h2>
        {<p>Click Here.👇</p>}
        
        <a className="external" href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">Open Apple App Store</a>
        <Link to="/" className="btn" style={{ marginTop: 12 }}>Back</Link>
      </div>
    </div>
  );
}