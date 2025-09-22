// import React from "react";
// import { AiOutlineHome, AiOutlineSearch, AiOutlineUser } from "react-icons/ai";
// import { MdOutlineVideoLibrary, MdOutlineAddBox } from "react-icons/md";
// import "./Sidebar.css";

// export default function Sidebar() {
//   return (
//     <div className="sidebar">
//       <h2 className="logo">Instagram</h2>
//       <nav className="sidebar-nav">
//         <a href="/home"><AiOutlineHome size={24} /> Home</a>
//         <a href="/search"><AiOutlineSearch size={24} /> Search</a>
//         <a href="/upload"><MdOutlineAddBox size={24} /> Upload</a>
//         <a href="/reels"><MdOutlineVideoLibrary size={24} /> Reels</a>
//         <a href="/profile"><AiOutlineUser size={24} /> Profile</a>
//       </nav>
//     </div>
//   );
// }
// import React from "react";
// import { FiHome, FiSearch, FiMessageSquare, FiBell, FiPlusSquare } from "react-icons/fi";
// import { MdOutlineExplore, MdOutlineVideoLibrary } from "react-icons/md";
// import { CgProfile } from "react-icons/cg";
// import { BiMenu } from "react-icons/bi";
// import "./Sidebar.css";

// export default function Sidebar() {
//   return (
//     <div className="sidebar">
     

//      <h1 className="logo">Instagram</h1>
//       <nav>
//         <a href="#"><FiHome /> Home</a>
//         <a href="#"><FiSearch /> Search</a>
//         <a href="#"><MdOutlineExplore /> Explore</a>
//         <a href="#"><MdOutlineVideoLibrary /> Reels</a>
//         <a href="#"><FiMessageSquare /> Messages</a>
//         <a href="#"><FiBell /> Notifications</a>
//         <a href="#"><FiPlusSquare /> Create</a>
//         <a href="#"><CgProfile /> Profile</a>
//       </nav>
//       <div className="more">
//         <a href="#"><BiMenu /> More</a>
//       </div>
//     </div>
//   );
// }
// import React from "react";
// import { FiHome, FiSearch, FiMessageSquare, FiBell, FiPlusSquare } from "react-icons/fi";
// import { MdOutlineExplore, MdOutlineVideoLibrary } from "react-icons/md";
// import { CgProfile } from "react-icons/cg";
// import { BiMenu } from "react-icons/bi";
// import "./Sidebar.css";

// export default function Sidebar() {
//   return (
//     <div className="sidebar">
//       {/* Instagram Logo */}
//       <h1 className="logo">
//         <img src="/images/logo.png" alt="Instagram" />
//       </h1>

//       {/* Navigation */}
//       <nav>
//         <a href="#"><FiHome /> Home</a>
//         <a href="#"><FiSearch /> Search</a>
//         <a href="#"><MdOutlineExplore /> Explore</a>
//         <a href="#"><MdOutlineVideoLibrary /> Reels</a>
//         <a href="#"><FiMessageSquare /> Messages</a>
//         <a href="#"><FiBell /> Notifications</a>
//         <a href="#"><FiPlusSquare /> Create</a>
//         <a href="#"><CgProfile /> Profile</a>
//       </nav>

//       {/* More */}
//       <div className="more">
//         <a href="#"><BiMenu /> More</a>
//       </div>
//     </div>
//   );
// }
// import React, { useState } from "react";
// import { FiHome, FiSearch, FiMessageSquare, FiBell, FiPlusSquare } from "react-icons/fi";
// import { MdOutlineExplore, MdOutlineVideoLibrary } from "react-icons/md";
// import { CgProfile } from "react-icons/cg";
// import { BiMenu } from "react-icons/bi";
// import "./Sidebar.css";

// export default function Sidebar() {
//   const [query, setQuery] = useState("");

//   const handleSearch = (e) => {
//     setQuery(e.target.value);
//     console.log("Searching:", e.target.value); // later you can filter posts
//   };

//   return (
//     <div className="sidebar">
//       {/* Instagram Logo */}
//       <h1 className="logo">
//         <img src="/images/logo.png" alt="Instagram" />
//       </h1>

//       {/* 🔍 Search Box */}
//       <div className="search-box">
//         <FiSearch className="search-icon" />
//         <input
//           type="text"
//           placeholder="Search"
//           value={query}
//           onChange={handleSearch}
//         />
//       </div>

//       {/* Navigation */}
//       <nav>
//         <a href="#"><FiHome /> Home</a>
//         <a href="#"><MdOutlineExplore /> Explore</a>
//         <a href="#"><MdOutlineVideoLibrary /> Reels</a>
//         <a href="#"><FiMessageSquare /> Messages</a>
//         <a href="#"><FiBell /> Notifications</a>
//         <a href="#"><FiPlusSquare /> Create</a>
//         <a href="#"><CgProfile /> Profile</a>
//       </nav>

//       {/* More */}
//       <div className="more">
//         <a href="#"><BiMenu /> More</a>
//       </div>
//     </div>
// )}
// import React, { useState } from "react";
// import { FiHome, FiSearch, FiMessageSquare, FiBell, FiPlusSquare } from "react-icons/fi";
// import { MdOutlineExplore, MdOutlineVideoLibrary } from "react-icons/md";
// import { CgProfile } from "react-icons/cg";
// import { BiMenu } from "react-icons/bi";
// import "./Sidebar.css";

// export default function Sidebar() {
//   const [query, setQuery] = useState("");

//   const handleSearch = (e) => {
//     setQuery(e.target.value);
//     console.log("Searching:", e.target.value); // later you can filter posts
//   };

//   return (
//     <div className="sidebar">
//       {/* Instagram Logo */}
//       <h1 className="logo">
//         <img src="/images/logo.png" alt="Instagram" />
//       </h1>

//       {/* 🔍 Search Box */}
//       <div className="search-box">
//         <FiSearch className="search-icon" />
//         <input
//           type="text"
//           placeholder="Search"
//           value={query}
//           onChange={handleSearch}
//         />
//       </div>

//       {/* Navigation */}
//       <nav>
//         <a href="#"><FiHome /> Home</a>
 
//         <a href="#"><MdOutlineExplore /> Explore</a>
//         <a href="#"><MdOutlineVideoLibrary /> Reels</a>
//         <a href="#"><FiMessageSquare /> Messages</a>
//         <a href="#"><FiBell /> Notifications</a>
//         <a href="#"><FiPlusSquare /> Create</a>
//         <a href="#"><CgProfile /> Profile</a>
//       </nav>

//       {/* More */}
//       <div className="more">
//         <a href="#"><BiMenu /> More</a>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiSearch, FiMessageSquare, FiBell, FiPlusSquare } from "react-icons/fi";
import { MdOutlineExplore, MdOutlineVideoLibrary } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { BiMenu } from "react-icons/bi";
import "./Sidebar.css";

export default function Sidebar() {
  const [query, setQuery] = useState("");
  const location = useLocation();

  const handleSearch = (e) => {
    setQuery(e.target.value);
    console.log("Searching:", e.target.value); // later you can filter posts
  };

  // highlight active page
  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <div className="sidebar">
      {/* Instagram Logo */}
      <h1 className="logo">
        <img src="/images/logo.png" alt="Instagram" />
      </h1>

      {/* 🔍 Search Box */}
      <div className="search-box">
        <FiSearch className="search-icon" size={22} />
        <input
          type="text"
          placeholder="Search"
          value={query}
          onChange={handleSearch}
        />
      </div>

      {/* Navigation */}
      <nav>
        <Link to="/home" className={`nav-link ${isActive("/home")}`}>
          <FiHome size={28} /> <span>Home</span>
        </Link>
        <Link to="/explore" className={`nav-link ${isActive("/explore")}`}>
          <MdOutlineExplore size={28} /> <span>Explore</span>
        </Link>
        <Link to="/reels" className={`nav-link ${isActive("/reels")}`}>
          <MdOutlineVideoLibrary size={28} /> <span>Reels</span>
        </Link>
        <Link to="/messages" className={`nav-link ${isActive("/messages")}`}>
          <FiMessageSquare size={28} /> <span>Messages</span>
        </Link>
        <Link to="/notifications" className={`nav-link ${isActive("/notifications")}`}>
          <FiBell size={28} /> <span>Notifications</span>
        </Link>
        <Link to="/create" className={`nav-link ${isActive("/create")}`}>
          <FiPlusSquare size={28} /> <span>Create</span>
        </Link>
        <Link to="/profile" className={`nav-link ${isActive("/profile")}`}>
          <CgProfile size={28} /> <span>Profile</span>
        </Link>
      </nav>

      {/* More */}
      <div className="more">
        <Link to="/more" className={`nav-link ${isActive("/more")}`}>
          <BiMenu size={28} /> <span>More</span>
        </Link>
      </div>
    </div>
  );
}

