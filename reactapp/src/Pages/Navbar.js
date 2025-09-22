// import React from "react";
// import { Link } from "react-router-dom";
// import { AiOutlineHome, AiOutlineSearch, AiOutlineUser } from "react-icons/ai";
// import { MdOutlineVideoLibrary, MdOutlineExplore, MdOutlineAddBox } from "react-icons/md";
// import { RiMessengerLine } from "react-icons/ri";
// import { FiHeart } from "react-icons/fi";
// import { FiMoreHorizontal } from "react-icons/fi";
// import "./Navbar.css";

// export default function Navbar() {
//   return (
//     <div className="navbar">
//       {/* ===== Logo ===== */}
//       <h1 className="logo">Instagram</h1>

//       {/* ===== Navigation Links ===== */}
//       <div className="nav-links">
//         <Link to="/home" className="nav-item"><AiOutlineHome size={24} /> <span>Home</span></Link>
//         <Link to="/search" className="nav-item"><AiOutlineSearch size={24} /> <span>Search</span></Link>
//         <Link to="/explore" className="nav-item"><MdOutlineExplore size={24} /> <span>Explore</span></Link>
//         <Link to="/reels" className="nav-item"><MdOutlineVideoLibrary size={24} /> <span>Reels</span></Link>
//         <Link to="/messages" className="nav-item"><RiMessengerLine size={24} /> <span>Messages</span></Link>
//         <Link to="/notifications" className="nav-item"><FiHeart size={24} /> <span>Notifications</span></Link>
//         <Link to="/create" className="nav-item"><MdOutlineAddBox size={24} /> <span>Create</span></Link>
//         <Link to="/profile" className="nav-item"><AiOutlineUser size={24} /> <span>Profile</span></Link>
//       </div>

//       {/* ===== Bottom "More" Option ===== */}
//       <div className="nav-footer">
//         <Link to="/more" className="nav-item"><FiMoreHorizontal size={24} /> <span>More</span></Link>
//       </div>
//     </div>
//   );
// }
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AiOutlineHome,
  AiOutlineSearch,
  AiOutlineUser,
} from "react-icons/ai";
import { MdOutlineVideoLibrary, MdOutlineExplore, MdOutlineAddBox } from "react-icons/md";
import { RiMessengerLine } from "react-icons/ri";
import { FiHeart, FiMoreHorizontal } from "react-icons/fi";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation(); // to highlight active link

  // Helper function to add "active" class
  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">Instagram</div>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/home" className={`nav-item ${isActive("/home")}`}>
          <AiOutlineHome size={24} /> <span>Home</span>
        </Link>
        <Link to="/search" className={`nav-item ${isActive("/search")}`}>
          <AiOutlineSearch size={24} /> <span>Search</span>
        </Link>
        <Link to="/explore" className={`nav-item ${isActive("/explore")}`}>
          <MdOutlineExplore size={24} /> <span>Explore</span>
        </Link>
        <Link to="/reels" className={`nav-item ${isActive("/reels")}`}>
          <MdOutlineVideoLibrary size={24} /> <span>Reels</span>
        </Link>
        <Link to="/messages" className={`nav-item ${isActive("/messages")}`}>
          <RiMessengerLine size={24} /> <span>Messages</span>
        </Link>
        <Link to="/notifications" className={`nav-item ${isActive("/notifications")}`}>
          <FiHeart size={24} /> <span>Notifications</span>
        </Link>
        <Link to="/create" className={`nav-item ${isActive("/create")}`}>
          <MdOutlineAddBox size={24} /> <span>Create</span>
        </Link>
        <Link to="/profile" className={`nav-item ${isActive("/profile")}`}>
          <AiOutlineUser size={24} /> <span>Profile</span>
        </Link>
        <Link to="/more" className={`nav-item ${isActive("/more")}`}>
          <AiOutlineUser size={24} /> <span>More</span>
        </Link>
      </div>

      {/* Bottom More Option */}
      <div className="nav-footer">
        <Link to="/more" className={`nav-item ${isActive("/more")}`}>
          <FiMoreHorizontal size={24} /> <span>More</span>
        </Link>
      </div>
    </nav>
  );
}
