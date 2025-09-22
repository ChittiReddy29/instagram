//  import React from "react";
//  import "./Profile.css";
//  import { FiPlusSquare, FiMenu } from "react-icons/fi";
//  import { AiOutlineHome, AiOutlineSearch, AiOutlineUser } from "react-icons/ai";
//  import { MdOutlineAddBox, MdOutlineVideoLibrary } from "react-icons/md";

//  export default function Profile() {
//    return (
//      <div className="profile-page">
//        {/* ===== Top Header ===== */}
//       <div className="top-bar">
//          <h2 className="username">mr_cool.chitti ▾</h2>
//        <div className="top-icons">
// //           <FiPlusSquare size={24} className="icon" />
// //           <FiMenu size={24} className="icon" />
// //         </div>
// //       </div>

// //       {/* ===== Profile Info ===== */}
// //       <div className="profile-header">
// //         <div className="avatar">
// //           <img src="/images/aa.jpg" alt="Profile" />
// //         </div>

// //         <div className="stats">
// //           <div>
// //             <b>0</b>
// //             <span>Posts</span>
// //           </div>
// //           <div>
// //             <b>210</b>
// //             <span>Followers</span>
// //           </div>
// //           <div>
// //             <b>343</b>
// //             <span>Following</span>
// //           </div>
// //         </div>
// //       </div>

// //       {/* ===== Name + Bio ===== */}
// //       <div className="profile-details">
// //         <p className="name">chitti reddy</p>
// //         <p className="bio">Neeru bhoomi velluva thelsuko mithramaa ☘️</p>
// //         <p className="handle">@mr_cool.chitti</p>
// //       </div>

// //       {/* ===== Buttons ===== */}
// //       <div className="buttons">
// //         <button className="btn">Edit profile</button>
// //         <button className="btn">Share profile</button>
// //       </div>

// //       {/* ===== Highlights ===== */}
// //       <div className="highlights">
// //         <div className="highlight">
// //           <div className="circle">+</div>
// //           <p>New</p>
// //         </div>
// //         <div className="highlight">
// //           <img src="/Pictures/bike.jpg" alt="Story" />
// //           <p>RE...</p>
// //         </div>
// //         <div className="highlight">
// //           <img src="/Pictures/beach.jpg" alt="Story" />
// //           <p>Vizag</p>
// //         </div>
// //         <div className="highlight">
// //           <img src="/Pictures/hyd.jpg" alt="Story" />
// //           <p>Hyd</p>
// //         </div>
// //       </div>

// //       {/* ===== Tabs ===== */}
// //       <div className="tabs">
// //         <MdOutlineAddBox size={26} className="tab-icon" />
// //         <MdOutlineVideoLibrary size={26} className="tab-icon" />
// //         <AiOutlineUser size={26} className="tab-icon" />
// //       </div>

// //       {/* ===== Bottom Navbar ===== */}
// //       <div className="bottom-nav">
// //         <AiOutlineHome size={28} className="nav-icon" />
// //         <AiOutlineSearch size={28} className="nav-icon" />
// //         <MdOutlineAddBox size={28} className="nav-icon" />
// //         <MdOutlineVideoLibrary size={28} className="nav-icon" />
// //         <AiOutlineUser size={28} className="nav-icon" />
// //       </div>
// //     </div>/   
//  });
// // ===== Profile Page Wrapper ===== 
import React from "react";
import "./Profile.css";
import { FiPlusSquare, FiMenu } from "react-icons/fi";
import { AiOutlineHome, AiOutlineSearch, AiOutlineUser } from "react-icons/ai";
import { MdOutlineAddBox, MdOutlineVideoLibrary } from "react-icons/md";

export default function Profile() {
  return (
    <div className="profile-page">
      {/* ===== Top Header ===== */}
      <div className="top-bar">
        <h2 className="username">mr_cool.chitti ▾</h2>
        <div className="top-icons">
          <FiPlusSquare size={24} className="icon" />
          <FiMenu size={24} className="icon" />
        </div>
      </div>

      {/* ===== Profile Info ===== */}
      <div className="profile-header">
        <div className="avatar">
          <img src="/images/aa.jpg" alt="Profile" />
        </div>

        <div className="stats">
          <div>
            <b>0</b>
            <span>Posts</span>
          </div>
          <div>
            <b>210</b>
            <span>Followers</span>
          </div>
          <div>
            <b>343</b>
            <span>Following</span>
          </div>
        </div>
      </div>

      {/* ===== Name + Bio ===== */}
      <div className="profile-details">
        <p className="name">chitti reddy</p>
        <p className="bio">Neeru bhoomi velluva thelsuko mithramaa ☘️</p>
        <p className="handle">@mr_cool.chitti</p>
      </div>

      {/* ===== Buttons ===== */}
      <div className="buttons">
        <button className="btn">Edit profile</button>
        <button className="btn">Share profile</button>
      </div>

      {/* ===== Highlights ===== */}
      <div className="highlights">
        <div className="highlight">
          <div className="circle">+</div>
          <p>New</p>
        </div>
        <div className="highlight">
          <img src="/Pictures/bike.jpg" alt="Story" />
          <p>RE...</p>
        </div>
        <div className="highlight">
          <img src="/Pictures/beach.jpg" alt="Story" />
          <p>Vizag</p>
        </div>
        <div className="highlight">
          <img src="/Pictures/hyd.jpg" alt="Story" />
          <p>Hyd</p>
        </div>
      </div>

      {/* ===== Tabs ===== */}
      <div className="tabs">
        <MdOutlineAddBox size={26} className="tab-icon" />
        <MdOutlineVideoLibrary size={26} className="tab-icon" />
        <AiOutlineUser size={26} className="tab-icon" />
      </div>

      {/* ===== Bottom Navbar ===== */}
      <div className="bottom-nav">
        <AiOutlineHome size={28} className="nav-icon" />
        <AiOutlineSearch size={28} className="nav-icon" />
        <MdOutlineAddBox size={28} className="nav-icon" />
        <MdOutlineVideoLibrary size={28} className="nav-icon" />
        <AiOutlineUser size={28} className="nav-icon" />
      </div>
    </div>
  );
}
