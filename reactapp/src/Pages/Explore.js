// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { FiSearch, FiX } from "react-icons/fi";
// import "./Explore.css";

// export default function Explore() {
//   const [query, setQuery] = useState("");
//   const [items, setItems] = useState([]);
//   const [selectedItem, setSelectedItem] = useState(null);

//   const UNSPLASH_KEY = "YOUR_UNSPLASH_API_KEY";
//   const PEXELS_KEY = "YOUR_PEXELS_API_KEY";

//   // Fetch images from Unsplash
//   const fetchImages = async (search = "") => {
//     const url = search
//       ? `https://api.unsplash.com/search/photos?query=${search}&per_page=20&client_id=${UNSPLASH_KEY}`
//       : `https://api.unsplash.com/photos/random?count=20&client_id=${UNSPLASH_KEY}`;

//     const res = await axios.get(url);
//     return search ? res.data.results : res.data;
//   };

//   // Fetch videos from Pexels
//   const fetchVideos = async () => {
//     const res = await axios.get(
//       "https://api.pexels.com/videos/popular?per_page=20",
//       { headers: { Authorization: PEXELS_KEY } }
//     );
//     return res.data.videos;
//   };

//   const loadExplore = async (search = "") => {
//     try {
//       const images = await fetchImages(search);
//       const videos = await fetchVideos();
//       // Mix images and videos randomly
//       const combined = [...images, ...videos].sort(() => 0.5 - Math.random());
//       setItems(combined);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     loadExplore();
//   }, []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     loadExplore(query);
//   };

//   return (
//     <div className="explore">
//       <h2>Explore</h2>

//       {/* Search */}
//       <form className="explore-search" onSubmit={handleSearch}>
//         <input
//           type="text"
//           placeholder="Search images or videos..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//         />
//         <button type="submit"><FiSearch /></button>
//       </form>

//       {/* Grid */}
//       <div className="explore-grid">
//         {items.map((item, index) => (
//           <div
//             key={index}
//             className="explore-item"
//             onClick={() => setSelectedItem(item)}
//           >
//             {item.urls ? (
//               <img src={item.urls.small} alt={item.alt_description} />
//             ) : (
//               <video src={item.video_files[0].link} />
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Lightbox */}
//       {selectedItem && (
//         <div className="lightbox" onClick={() => setSelectedItem(null)}>
//           <FiX className="close-icon" />
//           {selectedItem.urls ? (
//             <img src={selectedItem.urls.full} alt={selectedItem.alt_description} />
//           ) : (
//             <video controls autoPlay>
//               <source src={selectedItem.video_files[0].link} type="video/mp4" />
//             </video>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }
// import React from "react";
// import Navbar from "./Navbar";
// import "./Explore.css"; // rename CSS file accordingly

// // Example posts (replace with API data later)
// const posts = [
//   { type: "image", src: "https://wallpapers.com/images/hd/allu-arjun-hd-shot-of-coffee-b82k6wwc6yvzwxi9.jpg" },
//   { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
//   { type: "video", src: "https://www.w3schools.com/html/movie.mp4" },
//   { type: "image", src: "https://picsum.photos/id/1020/500/500" },
//   { type: "image", src: "https://picsum.photos/id/1021/500/500" },
//   { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
//   { type: "image", src: "https://picsum.photos/id/1023/500/500" },
//   { type: "video", src: "https://www.w3schools.com/html/movie.mp4" },
//   { type: "image", src: "https://picsum.photos/id/1025/500/500" },
//   { type: "video", src: "https://youtu.be/mC_zWwappLo?t=12" },
//   { type: "image", src: "https://cdn.telugucinema.com/wp-content/uploads/2025/09/alluarjun-dubaisep625f.jpg" },
//    { type: "image", src: "https://wallpapercave.com/wp/wp7949533.jpg" },
//     { type: "video", src: "https://media.tenor.com/B4zapUeAS4wAAAAC/allu-arjun-heroes.gif" },
// ];

// export default function Explore() {
//   return (
//     <div className="explore-page">
//       {/* Search Bar */}
//       <div className="explore-header">
//         <input
//           type="text"
//           placeholder="Search"
//           className="explore-input"
//         />
//       </div>

//       {/* Grid of posts */}
//       <div className="explore-grid">
//         {posts.map((post, index) => (
//           <div key={index} className="grid-item">
//             {post.type === "image" ? (
//               <img src={post.src} alt={`post-${index}`} />
//             ) : (
//               <video src={post.src} controls />
//             )}

//             {/* Video overlay icon */}
//             {post.type === "video" && (
//               <div className="video-icon">▶</div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Bottom Navbar */}
//       <Navbar />
//     </div>
//   );
// }
import React from "react";
import Navbar from "./Navbar";
import "./Explore.css";

// Example posts (replace with API data later)
const posts = [
  { type: "image", src: "https://wallpapers.com/images/hd/allu-arjun-hd-shot-of-coffee-b82k6wwc6yvzwxi9.jpg" },
  { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
  { type: "video", src: "https://c.tenor.com/HXgRI2soXNwAAAAd/jkl-south-jkl-telugu.gif" },
  { type: "image", src: "https://media.tenor.com/images/50a797a190dcce908f7b3aeee5acff96/tenor.gif" },
  { type: "image", src: "https://picsum.photos/id/1021/500/500" },
  { type: "video", src: "https://i.pinimg.com/originals/f3/b9/ef/f3b9ef7f7d72a1c4ca544953b4073e8c.gif" },
  { type: "image", src: "https://picsum.photos/id/1023/500/500" },
  { type: "video", src: "https://www.w3schools.com/html/movie.mp4" },
  { type: "image", src: "https://picsum.photos/id/1025/500/500" },
  { type: "video", src: "https://i.pinimg.com/originals/f4/97/22/f49722d8ab10179e5c6fa108c0030e12.gif" }, // YouTube
  { type: "image", src: "https://cdn.telugucinema.com/wp-content/uploads/2025/09/alluarjun-dubaisep625f.jpg" },
  { type: "image", src: "https://wallpapercave.com/wp/wp7949533.jpg" },
  { type: "video", src: "https://media.tenor.com/B4zapUeAS4wAAAAC/allu-arjun-heroes.gif" }, // GIF
    { type: "image", src: "https://wallpapers.com/images/hd/allu-arjun-hd-shot-of-coffee-b82k6wwc6yvzwxi9.jpg" },
  { type: "video", src: "https://media.tenor.com/FV_QbmIhtI8AAAAC/tamil-actress-gif-tamil-heroin-gif.gif" },
  { type: "video", src: "https://media.tenor.com/EukiZBcXQIQAAAAM/eye-telugu-telugu-eye.gif" },
  { type: "image", src: "https://c.tenor.com/Lkljd5DExD0AAAAC/brahmi-telugu.gif" },
  { type: "image", src: "https://picsum.photos/id/1021/500/500" },
  { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
  { type: "image", src: "https://picsum.photos/id/1023/500/500" },
  { type: "video", src: "https://www.w3schools.com/html/movie.mp4" },
  { type: "image", src: "https://picsum.photos/id/1025/500/500" },
  { type: "video", src: "https://youtu.be/mC_zWwappLo?t=12" }, // YouTube
  { type: "image", src: "https://cdn.telugucinema.com/wp-content/uploads/2025/09/alluarjun-dubaisep625f.jpg" },
  { type: "image", src: "https://wallpapercave.com/wp/wp7949533.jpg" },
  { type: "video", src: "https://media.tenor.com/B4zapUeAS4wAAAAC/allu-arjun-heroes.gif" }, // GIF
];

export default function Explore() {
  return (
    <div className="explore-page">
      {/* Search Bar */}
      <div className="explore-header">
        <input type="text" placeholder="Search" className="explore-input" />
      </div>

      {/* Grid of posts */}
      <div className="explore-grid">
        {posts.map((post, index) => (
          <div key={index} className="grid-item">
            {post.type === "image" ? (
              <img src={post.src} alt={`post-${index}`} />
            ) : post.src.includes("youtube") ? (
              <iframe
                src={post.src.replace("youtu.be/", "www.youtube.com/embed/")}
                title={`video-${index}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : post.src.endsWith(".gif") ? (
              <img src={post.src} alt={`gif-${index}`} />
            ) : (
              <video src={post.src} controls autoPlay muted loop />
            )}

            {/* Video overlay icon */}
            {post.type === "video" && <div className="video-icon">▶</div>}
          </div>
        ))}
      </div>

      {/* Bottom Navbar */}
      <Navbar />
    </div>
  );
}
