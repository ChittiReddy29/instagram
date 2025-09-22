import React, { useState } from "react";
import "./Reels.css";
import { FiHeart } from "react-icons/fi";
import { MdOutlineChatBubbleOutline } from "react-icons/md";
import { RiSendPlaneLine } from "react-icons/ri";
import { BsBookmark } from "react-icons/bs";

export default function Reels() {
  const [reelsData, setReelsData] = useState([
    {
      id: 1,
      username: "NTR",
      video: "/videos/reel1.mp4",
      caption: "Enjoying the vibes 🌟",
      likes: "10.2K",
      comments: "512",
      shares: "200",
    },
    {
      id: 2,
      username: "AA",
      video: "/videos/reel2.mp4",
      caption: "Beautiful evening 🌇",
      likes: "8.7K",
      comments: "321",
      shares: "150",
    },
  ]);

  // Handle upload
  const handleUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const videoURL = URL.createObjectURL(file);
      const newReel = {
        id: reelsData.length + 1,
        username: "you",
        video: videoURL,
        caption: "My new reel 🎥",
        likes: "0",
        comments: "0",
        shares: "0",
      };
      setReelsData([newReel, ...reelsData]); // New reel at top
    }
  };

  return (
    <div className="reels-container">
      {/* Upload input */}
      <div className="upload-box">
        <label htmlFor="upload" className="upload-label">
          + Upload Reel
        </label>
        <input
          type="file"
          id="upload"
          accept="video/*"
          style={{ display: "none" }}
          onChange={handleUpload}
        />
      </div>

      {reelsData.map((reel) => (
        <div key={reel.id} className="reel">
          <video className="reel-video" src={reel.video} loop autoPlay muted />

          <div className="reel-info">
            <h4>@{reel.username}</h4>
            <p>{reel.caption}</p>
          </div>

          <div className="reel-actions">
            <FiHeart className="action-icon" />
            <span>{reel.likes}</span>
            <MdOutlineChatBubbleOutline className="action-icon" />
            <span>{reel.comments}</span>
            <RiSendPlaneLine className="action-icon" />
            <span>{reel.shares}</span>
            <BsBookmark className="action-icon" />
          </div>
        </div>
      ))}
    </div>
  );
}

