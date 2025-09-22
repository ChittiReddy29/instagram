import React from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  React.useEffect(() => {
    // Clear user session (if you add authentication later)
    localStorage.clear();
    navigate("/login"); // Redirect to login page
  }, [navigate]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Logging out...</h1>
    </div>
  );
}
