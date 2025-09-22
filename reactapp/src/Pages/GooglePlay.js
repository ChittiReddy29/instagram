import React from "react";
import { Link } from "react-router-dom";

export default function GooglePlay() {
  return (
    <div className="page-center">
      <div className="card small-card">
        <h2>Google Play</h2>
        {/* <p>Demo page. In production you would link to Google Play URL.</p> */}
          {<p>Click Here.👇</p>}
        <a className="external" href="https://play.google.com/store" target="_blank" rel="noreferrer">Open Google Play</a>
        <Link to="/" className="btn" style={{ marginTop: 12 }}>Back</Link>
      </div>
    </div>
  );
}