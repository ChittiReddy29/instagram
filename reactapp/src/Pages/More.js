// import React from "react";
// import "./More.css";

// export default function More() {
//   return (
//     <div className="more-page">
//       <h2>More Options</h2>

//       <div className="more-section">
//         <h3>Account</h3>
//         <ul>
//           <li>Settings</li>
//           <li>Saved</li>
//           <li>Switch Account</li>
//         </ul>
//       </div>

//       <div className="more-section">
//         <h3>Support</h3>
//         <ul>
//           <li>Help Center</li>
//           <li>Report a Problem</li>
//           <li>About</li>
//         </ul>
//       </div>

//       <div className="more-section logout">
//         <button className="logout-btn">Log Out</button>
//       </div>
//     </div>
//   );
// }
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./More.css";

// export default function More() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     // Perform logout logic here (like clearing auth tokens)
//     navigate("/login"); // Navigate to login page
//   };

//   return (
//     <div className="more-page">
//       <h2>More Options</h2>

//       <div className="more-section">
//         <h3>Account</h3>
//         <ul>
//           <li>Settings</li>
//           <li>Saved</li>
//           <li>Switch Account</li>
//         </ul>
//       </div>

//       <div className="more-section">
//         <h3>Support</h3>
//         <ul>
//           <li>Help Center</li>
//           <li>Report a Problem</li>
//           <li>About</li>
//         </ul>
//       </div>

//       <div className="more-section logout">
//         <button className="logout-btn" onClick={handleLogout}>
//           Log Out
//         </button>
//       </div>
//     </div>
//   );
// }
import React from "react";
import { useNavigate } from "react-router-dom";
import "./More.css";

export default function More() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear login/auth state
    localStorage.removeItem("isLoggedIn");

    // Navigate to login page and prevent going back
    navigate("/login", { replace: true });
  };

  return (
    <div className="more-page">
      <h2>More Options</h2>

      <div className="more-section">
        <h3>Account</h3>
        <ul>
          <li>Settings</li>
          <li>Saved</li>
          <li>Switch Account</li>
        </ul>
      </div>

      <div className="more-section">
        <h3>Support</h3>
        <ul>
          <li>Help Center</li>
          <li>Report a Problem</li>
          <li>About</li>
        </ul>
      </div>

      <div className="more-section logout">
        <button className="logout-btn" onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
}
