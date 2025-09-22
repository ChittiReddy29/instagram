// import React from "react";
// import "./Suggestions.css";

// export default function Suggestions() {
//   const suggestions = [
//     { username: "Rashmika", img: "/images/ras.jpg" },
//     { username: "nivi", img: "/images/nivi.jpg" },
//     { username: "pallavi", img: "/images/pall.jpg" },
//   ];

//   return (
//     <div className="suggestions">
//       <h3>Suggestions for you</h3>
//       {suggestions.map((user, index) => (
//         <div key={index} className="suggestion">
//           <img src={user.img} alt={user.username} className="suggestion-img" />
//           <p className="suggestion-username">{user.username}</p>
//           <button className="follow-btn">Follow</button>
//         </div>
//       ))}
//     </div>
//   );
// }
// 
import React, { useState } from "react";
import "./Suggestions.css";

export default function Suggestions() {
  const initialSuggestions = [
    { username: "Rashmika", img: "/images/ras.jpg", info: "Popular Actor", followed: false },
    { username: "Nivi", img: "/images/nivi.jpg", info: "Suggested for you", followed: false },
    { username: "Pallavi", img: "/images/pall.jpg", info: "Followed by friends", followed: false },
  ];

  const [suggestions, setSuggestions] = useState(initialSuggestions);

  const toggleFollow = (index) => {
    setSuggestions((prev) =>
      prev.map((user, i) =>
        i === index ? { ...user, followed: !user.followed } : user
      )
    );
  };

  return (
    <div className="suggestions">
      <div className="suggestions-header">
        <h3>Suggestions for you</h3>
        <span className="see-all">See All</span>
      </div>

      {suggestions.map((user, index) => (
        <div key={index} className="suggestion">
          <img
            src={user.img}
            alt={user.username}
            className="suggestion-img"
          />
          <div className="suggestion-info">
            <p className="suggestion-username">{user.username}</p>
            <span className="suggestion-sub">{user.info}</span>
          </div>
          <button
            className={`follow-btn ${user.followed ? "following" : ""}`}
            onClick={() => toggleFollow(index)}
          >
            {user.followed ? "Following ✓" : "Follow"}
          </button>
        </div>
      ))}
    </div>
  );
}
