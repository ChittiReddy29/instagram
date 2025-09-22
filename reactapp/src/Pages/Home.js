// import React from "react";
// import Sidebar from "./Sidebar";
// import StoryBar from "./StoryBar";
// import Post from "./Post";
// import Suggestions from "./Suggestions";
// import "./Home.css";

// export default function Home() {
//   const posts = [
//     {
//       username: "misssuzieloves",
//       profileImg: "/Pictures/profile1.jpg",
//       img: "/Pictures/post1.jpg",
//       likes: "2,341",
//       comments: "128",
//       shares: "67",
//       caption: "Café M ☕🥐",
//       time: "1 day ago",
//     },
//     {
//       username: "jntr",
//       profileImg: "/Pictures/ntr.jpg",
//       img: "/Pictures/ntr.jpg",
//       likes: "5,122",
//       comments: "289",
//       shares: "104",
//       caption: "Guts ⚔️",
//       time: "2 days ago",
//     },
//     {
//       username: "ALLUARJUN",
//       profileImg: "/Pictures/AA.jpg",
//       img: "/Pictures/AA.jpg",
//       likes: "9,781",
//       comments: "510",
//       shares: "190",
//       caption: "Pushpa 🔥",
//       time: "3 days ago",
//     },
//   ];

//   return (
//     <div className="home-layout">
//       {/* ===== Left Sidebar (Navigation) ===== */}
//       <aside className="sidebar">
//         <Sidebar />
//       </aside>

//       {/* ===== Center Feed ===== */}
//       <main className="feed-section">
//         <StoryBar />
//         <div className="feed">
//           {posts.map((post, index) => (
//             <Post key={index} {...post} />
//           ))}
//         </div>
//       </main>

//       {/* ===== Right Sidebar (Suggestions) ===== */}
//       <aside className="rightbar">
//         <Suggestions />
//       </aside>
//     </div>
//   );
// }
// import React from "react";
// import Sidebar from "./Sidebar";
// import StoryBar from "./StoryBar";
// import Post from "./Post";
// import Suggestions from "./Suggestions";
// import "./Home.css";

// export default function Home() {
//   // ===== Sample Posts Data =====
//   const posts = [
//     {
//       username: "misssuzieloves",
//       profileImg: "/Pictures/profile1.jpg",
//       img: "/Pictures/post1.jpg",
//       likes: "2,341",
//       comments: "128",
//       shares: "67",
//       caption: "Café M ☕🥐",
//       time: "1 day ago",
//     },
//     {
//       username: "jntr",
//       profileImg: "/Pictures/ntr.jpg",
//       img: "/Pictures/ntr.jpg",
//       likes: "5,122",
//       comments: "289",
//       shares: "104",
//       caption: "Guts ⚔️",
//       time: "2 days ago",
//     },
//     {
//       username: "ALLUARJUN",
//       profileImg: "/Pictures/AA.jpg",
//       img: "/Pictures/AA.jpg",
//       likes: "9,781",
//       comments: "510",
//       shares: "190",
//       caption: "Pushpa 🔥",
//       time: "3 days ago",
//     },
//   ];

//   return (
//     <div className="home-layout">
//       {/* ===== Left Sidebar (Navigation) ===== */}
//       <aside className="sidebar">
//         <Sidebar />
//       </aside>

//       {/* ===== Center Feed Section ===== */}
//       <main className="feed-section">
//         {/* Stories */}
//         <StoryBar />

//         {/* Feed Posts */}
//         <div className="feed">
//           {posts.map((post, index) => (
//             <Post key={index} {...post} />
//           ))}
//         </div>
//       </main>

//       {/* ===== Right Sidebar (Suggestions) ===== */}
//       <aside className="rightbar">
//         <Suggestions />
//       </aside>
//     </div>
//   );
// }


// import React from "react";
// import Sidebar from "./Sidebar";
// import StoryBar from "./StoryBar";
// import Post from "./Post";
// import Suggestions from "./Suggestions";
// import { FiMessageSquare, FiBell, FiPlusSquare, FiLogOut } from "react-icons/fi";
// import "./Home.css";

// export default function Home() {
//   const posts = [
//     {
//       username: "misssuzieloves",
//       profileImg: "/Pictures/profile1.jpg",
//       img: "/Pictures/post1.jpg",
//       likes: "2,341",
//       comments: "128",
//       shares: "67",
//       caption: "Café M ☕🥐",
//       time: "1 day ago",
//     },
//     {
//       username: "jntr",
//       profileImg: "/Pictures/ntr.jpg",
//       img: "/Pictures/ntr.jpg",
//       likes: "5,122",
//       comments: "289",
//       shares: "104",
//       caption: "Guts ⚔️",
//       time: "2 days ago",
//     },
//     {
//       username: "ALLUARJUN",
//       profileImg: "/Pictures/AA.jpg",
//       img: "/Pictures/AA.jpg",
//       likes: "9,781",
//       comments: "510",
//       shares: "190",
//       caption: "Pushpa 🔥",
//       time: "3 days ago",
//     },
//   ];

//   return (
//     <div className="home-layout">
//       {/* ===== Left Sidebar ===== */}
//       <aside className="sidebar">
//         <Sidebar />
//       </aside>

//       {/* ===== Center Feed Section ===== */}
//       <main className="feed-section">
//         {/* ===== Header with Buttons ===== */}
//         <header className="feed-header">
//           <div className="header-buttons">
//             <button className="header-btn"><FiMessageSquare size={20} /> Messages</button>
//             <button className="header-btn"><FiBell size={20} /> Notifications</button>
//             <button className="header-btn"><FiPlusSquare size={20} /> Create</button>
//             <button className="header-btn logout"><FiLogOut size={20} /> Logout</button>
//           </div>
//         </header>

//         {/* Stories */}
//         <section className="stories">
//           <StoryBar />
//         </section>

//         {/* Feed Posts */}
//         <section className="feed">
//           {posts.map((post, index) => (
//             <Post key={index} {...post} />
//           ))}
//         </section>
//       </main>

//       {/* ===== Right Sidebar (Suggestions) ===== */}
//       <aside className="rightbar">
//         <Suggestions />
//       </aside>
//     </div>
//   );
// }
// import React from "react";
// import Sidebar from "./Sidebar";
// import StoryBar from "./StoryBar";
// import Post from "./Post";
// import Suggestions from "./Suggestions";
// import { Link } from "react-router-dom";
// import { FiMessageSquare, FiBell, FiPlusSquare, FiLogOut } from "react-icons/fi";
// import "./Home.css";

// export default function Home() {
//   const posts = [
//     {
//       username: "misssuzieloves",
//       profileImg: "/Pictures/profile1.jpg",
//       img: "/Pictures/post1.jpg",
//       likes: "2,341",
//       comments: "128",
//       shares: "67",
//       caption: "Café M ☕🥐",
//       time: "1 day ago",
//     },
//     {
//       username: "jntr",
//       profileImg: "/Pictures/ntr.jpg",
//       img: "/Pictures/ntr.jpg",
//       likes: "5,122",
//       comments: "289",
//       shares: "104",
//       caption: "Guts ⚔️",
//       time: "2 days ago",
//     },
//     {
//       username: "ALLUARJUN",
//       profileImg: "/Pictures/AA.jpg",
//       img: "/Pictures/AA.jpg",
//       likes: "9,781",
//       comments: "510",
//       shares: "190",
//       caption: "Pushpa 🔥",
//       time: "3 days ago",
//     },
//   ];

//   return (
//     <div className="home-layout">
//       {/* ===== Left Sidebar ===== */}
//       <aside className="sidebar">
//         <Sidebar />
//       </aside>

//       {/* ===== Center Feed Section ===== */}
//       <main className="feed-section">
//         {/* ===== Header with Buttons ===== */}
//         <header className="feed-header">
//           <div className="header-buttons">
//             <Link to="/messages" className="header-btn"><FiMessageSquare size={20} /> Messages</Link>
//             <Link to="/notifications" className="header-btn"><FiBell size={20} /> Notifications</Link>
//             <Link to="/create" className="header-btn"><FiPlusSquare size={20} /> Create</Link>
//             <Link to="/logout" className="header-btn logout"><FiLogOut size={20} /> Logout</Link>
//           </div>
//         </header>

//         {/* Stories */}
//         <section className="stories">
//           <StoryBar />
//         </section>

//         {/* Feed Posts */}
//         <section className="feed">
//           {posts.map((post, index) => (
//             <Post key={index} {...post} />
//           ))}
//         </section>
//       </main>

//       {/* ===== Right Sidebar (Suggestions) ===== */}
//       <aside className="rightbar">
//         <Suggestions />
//       </aside>
//     </div>
//   );
// }
import React from "react";
import Sidebar from "./Sidebar";
import StoryBar from "./StoryBar";
import Post from "./Post";
import Suggestions from "./Suggestions";
import { FiMessageSquare, FiBell, FiPlusSquare } from "react-icons/fi";
import "./Home.css";

export default function Home() {
  const posts = [
    {
      username: "Narendra Modi",
      profileImg: "/images/modi.jpg",
      img: "/images/modi.jpg",
      likes: "2,341",
      comments: "128",
      shares: "67",
      caption: "Café M ☕🥐",
      time: "1 day ago",
    },
    {
      username: "jntr",
      profileImg: "/images/ntr.png",
      img: "/images/ntr.png",
      likes: "5,122",
      comments: "289",
      shares: "104",
      caption: "Ntr",
      time: "2 days ago",
    },
      {
      username: "ALLUArjun",
      profileImg: "/images/aa.jpg",
      img: "/images/aa.jpg",
      likes: "5,122",
      comments: "285",
      shares: "104",
      caption: "Bhaii",
      time: "2 days ago",
    },
  ];

  return (
    <div className="home-layout">
      {/* ===== Left Sidebar (Navigation) ===== */}
      <aside className="sidebar">
        <Sidebar />
      </aside>

      {/* ===== Center Feed ===== */}
      <main className="feed-section">
        {/* ===== Top Header ===== */}
        <header className="top-header">
          <h1 className="logo">Instagram</h1>
          <div className="top-icons">
            <FiMessageSquare size={22} />
            <FiBell size={22} />
            <FiPlusSquare size={22} />
          </div>
        </header>

        {/* ===== Stories ===== */}
        <section className="stories">
          <StoryBar />
        </section>

        {/* ===== Posts Feed ===== */}
        <section className="feed">
          {posts.map((post, index) => (
            <Post key={index} {...post} />
          ))}
        </section>
      </main>

      {/* ===== Right Sidebar (Suggestions) ===== */}
      <aside className="rightbar">
        <Suggestions />
      </aside>
    </div>
  );
}
