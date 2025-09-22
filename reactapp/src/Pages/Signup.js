import React from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="page-center">
      <div className="card small-card">
        {/* {/<h2>Create an account</h2> */}
        
        {/* // <p>This is a demo signup page. You can wire this to your backend.</p> */} 
          {<p>Click Here.👇</p>}
        <Link to="/" className="btn">Back to Login</Link>
      </div>
    </div>
  );
}