import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const sampleUsers = [
  { name: "chittiv@gmail.com", pwd: "chitti123" },
  { name: "user1@gmail.com", pwd: "user123" },
  { name: "user2@gmail.com", pwd: "pass456" },
  { name: "user3@gmail.com", pwd: "hello789" },
  { name: "user4@gmail.com", pwd: "test000" },
];

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!identifier || !password) {
      setMessage("Please enter username and password.");
      return;
    }

    const foundUser = sampleUsers.find(
      (u) => u.name === identifier && u.pwd === password
    );

    if (!foundUser) {
      setMessage("Invalid username or password.");
      return;
    }

    setMessage(`Logged in as ${identifier}`);
    setTimeout(() => navigate("/home"), 600);
  }

  return (
    <div className="page-center">
      <div className="card">
        <h1 className="logo">Instagram</h1>

        <form className="form" onSubmit={handleSubmit}>
          <input
            className="input"
            placeholder="Phone number, username, or email"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn" type="submit">
            Log In
          </button>
        </form>

        <Link className="forgot" to="/forgot">
          Forgot password?
        </Link>

        {message && <div className="message">{message}</div>}
      </div>

      <div className="card card-signup">
        <span>Don’t have an account? </span>
        <Link to="/signup" className="signup-link">
          Sign up
        </Link>
      </div>

      <div className="store-row">
        <Link to="/appstore" className="store-badge">
          Download on the App Store
        </Link>
        <Link to="/googleplay" className="store-badge">
          GET IT ON Google Play
        </Link>
      </div>
    </div>
  );
}

// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Login.css";

// const sampleUsers = [
//   { name: "chittiv@gmail.com", pwd: "chitti123" },
//   { name: "user1@gmail.com", pwd: "user123" },
//   { name: "user2@gmail.com", pwd: "pass456" },
//   { name: "user3@gmail.com", pwd: "hello789" },
//   { name: "user4@gmail.com", pwd: "test000" },
// ];

// const isAuthenticated = () => localStorage.getItem("isLoggedIn") === "true";
// const loginUser = () => localStorage.setItem("isLoggedIn", "true");

// export default function Login() {
//   const [identifier, setIdentifier] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (isAuthenticated()) {
//       navigate("/home", { replace: true });
//     }
//   }, [navigate]);

//   function handleSubmit(e) {
//     e.preventDefault();

//     if (!identifier || !password) {
//       setMessage("Please enter username and password.");
//       return;
//     }

//     const foundUser = sampleUsers.find(
//       (u) => u.name === identifier && u.pwd === password
//     );

//     if (!foundUser) {
//       setMessage("Invalid username or password.");
//       return;
//     }

//     loginUser();
//     navigate("/home", { replace: true });
//   }

//   return (
//     <div className="login-page">
//       {/* LEFT IMAGE SECTION */}
//       <div className="login-left">
//         <img
//           src="/images/in.png"
//           alt="Instagram mockup"
//           className="mockup-img"
//         />
//       </div>

//       {/* RIGHT FORM SECTION */}
//       <div className="login-right">
//         <div className="card">
//           <h1 className="logo">Instagram</h1>

//           <form className="form" onSubmit={handleSubmit}>
//             <input
//               className="input"
//               placeholder="Phone number, username, or email"
//               value={identifier}
//               onChange={(e) => setIdentifier(e.target.value)}
//             />
//             <input
//               className="input"
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//             <button className="btn" type="submit">
//               Log In
//             </button>
//           </form>

//           <Link className="forgot" to="/forgot">
//             Forgot password?
//           </Link>

//           {message && <div className="message">{message}</div>}
//         </div>

//         <div className="card card-signup">
//           <span>Don’t have an account? </span>
//           <Link to="/signup" className="signup-link">
//             Sign up
//           </Link>
//         </div>

//         <div className="store-row">
//           <Link to="/appstore" className="store-badge">
//             Download on the App Store
//           </Link>
//           <Link to="/googleplay" className="store-badge">
//             GET IT ON Google Play
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }
// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Login.css";

// const sampleUsers = [
//   { name: "chittiv@gmail.com", pwd: "chitti123" },
//   { name: "user1@gmail.com", pwd: "user123" },
//   { name: "user2@gmail.com", pwd: "pass456" },
//   { name: "user3@gmail.com", pwd: "hello789" },
//   { name: "user4@gmail.com", pwd: "test000" },
// ];

// const isAuthenticated = () => localStorage.getItem("isLoggedIn") === "true";
// const loginUser = () => localStorage.setItem("isLoggedIn", "true");

// export default function Login() {
//   const [identifier, setIdentifier] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (isAuthenticated()) {
//       navigate("/home", { replace: true });
//     }
//   }, [navigate]);

//   function handleSubmit(e) {
//     e.preventDefault();

//     if (!identifier || !password) {
//       setMessage("Please enter username and password.");
//       return;
//     }

//     const foundUser = sampleUsers.find(
//       (u) => u.name === identifier && u.pwd === password
//     );

//     if (!foundUser) {
//       setMessage("Invalid username or password.");
//       return;
//     }

//     loginUser();
//     navigate("/home", { replace: true });
//   }

//   return (
//     <div className="login-page">
//       <div className="login-container">
//         {/* LEFT MOCKUP IMAGE */}
//         <div className="login-left">
//           <div className="phone-frame">
//             <img
//               src="/images/in.png"
//               alt="Instagram mockup"
//               className="mockup-img"
//             />
//           </div>
//         </div>

//         {/* RIGHT FORM */}
//         <div className="login-right">
//           <div className="card">
//             <h1 className="logo">Instagram</h1>

//             <form className="form" onSubmit={handleSubmit}>
//               <input
//                 className="input"
//                 placeholder="Phone number, username, or email"
//                 value={identifier}
//                 onChange={(e) => setIdentifier(e.target.value)}
//               />
//               <input
//                 className="input"
//                 type="password"
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//               <button className="btn" type="submit">
//                 Log In
//               </button>
//             </form>

//             <Link className="forgot" to="/forgot">
//               Forgot password?
//             </Link>

//             {message && <div className="message">{message}</div>}
//           </div>

//           <div className="card card-signup">
//             <span>Don’t have an account? </span>
//             <Link to="/signup" className="signup-link">
//               Sign up
//             </Link>
//           </div>

//           <div className="store-row">
//             <Link to="/appstore" className="store-badge">
//               Download on the App Store
//             </Link>
//             <Link to="/googleplay" className="store-badge">
//               GET IT ON Google Play
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
