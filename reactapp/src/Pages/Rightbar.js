import React from "react";
import "./Rightbar.css";

export default function Rightbar() {
  const suggestions = [
    { name: "williamfearby", follows: "Follows you" },
    { name: "carlscharwath", follows: "Followed by mystinlwee" },
    { name: "flxgarcia2000", follows: "Follows you" },
    { name: "yusufzaibrahimkhan", follows: "Follows you" },
    { name: "douglasdebelakauthor", follows: "Suggested for you" },
  ];

  return (
    <div className="rightbar">
      {/* Profile switch */}
      <div className="profile-switch">
        <img src="/Pictures/profile1.jpg" alt="profile" />
        <div>
          <b>your_username</b>
          <p>Switch</p>
        </div>
      </div>

      {/* Suggestions */}
      <div className="suggestions">
        <div className="title">
          <p>Suggested for you</p>
          <a href="#">See All</a>
        </div>
        {suggestions.map((s, i) => (
          <div className="suggestion" key={i}>
            <img src="/Pictures/profile1.jpg" alt={s.name} />
            <div>
              <b>{s.name}</b>
              <p>{s.follows}</p>
            </div>
            <a href="#">Follow</a>
          </div>
        ))}
      </div>
    </div>
  );
}
