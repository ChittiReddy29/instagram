// import React from "react";
// import Navbar from "./Navbar";
// import "./Search.css";

// // Example image/video posts (replace with API data if needed)
// const posts = [
//   { type: "image", src: "https://picsum.photos/id/1015/500/500" },
//   { type: "video", src: "https://picsum.photos/id/1011/500/500" },
//   { type: "video", src: "https://picsum.photos/id/1012/500/500" },
//   { type: "image", src: "https://picsum.photos/id/1020/500/500" },
//   { type: "image", src: "https://picsum.photos/id/1021/500/500" },
//   { type: "video", src: "https://picsum.photos/id/1022/500/500" },
//   { type: "image", src: "https://picsum.photos/id/1023/500/500" },
//   { type: "video", src: "https://picsum.photos/id/1024/500/500" },
//   { type: "image", src: "https://picsum.photos/id/1025/500/500" },
// ];

// export default function Search() {
//   return (
//     <div className="search-page">
//       {/* Top search bar */}
//       <div className="search-header">
//         <input type="text" placeholder="Search" className="search-input" />
//       </div>

//       {/* Grid of posts */}
//       <div className="search-grid">
//         {posts.map((post, index) => (
//           <div key={index} className="grid-item">
//             <img src={post.src} alt="post" />
//             {post.type === "video" && (
//               <div className="video-icon">▶</div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Bottom navbar */}
//       <Navbar />
//     </div>
//   );
// }
import React, { useState } from "react";
import "./Search.css";

export default function Search({ posts }) {
  const [query, setQuery] = useState("");

  // filter posts by username or caption
  const filteredPosts = posts.filter(
    (post) =>
      post.username.toLowerCase().includes(query.toLowerCase()) ||
      post.caption.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="search-page">
      {/* Search Input */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Search Results */}
      <div className="search-results">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post, i) => (
            <div key={i} className="search-result">
              <img src={post.img} alt={post.username} />
              <div className="result-info">
                <h4>{post.username}</h4>
                <p>{post.caption}</p>
              </div>
            </div>
          ))
        ) : (
          <p>No results found.</p>
        )}
      </div>
    </div>
  );
}
