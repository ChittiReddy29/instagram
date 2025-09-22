// import React from "react";
// import { FiHeart, FiMessageCircle, FiSend, FiBookmark } from "react-icons/fi";
// import { BsThreeDots } from "react-icons/bs";
// import "./Post.css";

// export default function Post({ username, profileImg, img, likes, comments, caption, time }) {
//   return (
//     <div className="post">
//       {/* ===== Post Header ===== */}
//       <div className="post-header">
//         <div className="post-user">
//           <img src={profileImg} alt={username} className="post-profile-img" />
//           <p className="post-username">{username}</p>
//         </div>
//         <BsThreeDots className="post-options" />
//       </div>

//       {/* ===== Post Image ===== */}
//       <div className="post-image">
//         <img src={img} alt="post" />
//       </div>

//       {/* ===== Post Actions ===== */}
//       <div className="post-actions">
//         <div className="left-actions">
//           <FiHeart size={24} />
//           <FiMessageCircle size={24} />
//           <FiSend size={24} />
//         </div>
//         <FiBookmark size={24} />
//       </div>

//       {/* ===== Post Info ===== */}
//       <div className="post-info">
//         <p className="likes">{likes} likes</p>
//         <p className="caption"><strong>{username}</strong> {caption}</p>
//         <p className="comments">View all {comments} comments</p>
//         <p className="time">{time}</p>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import { FiHeart, FiMessageCircle, FiSend } from "react-icons/fi";
import "./Post.css";

export default function Post({ username, profileImg, img, likes, caption, time }) {
  // Convert likes string to number
  const [likeCount, setLikeCount] = useState(parseInt(likes.replace(/,/g, "")));
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  // Like button handler
  const handleLike = () => {
    if (liked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }
    setLiked(!liked);
  };

  // Comment submit handler
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim() === "") return;
    setComments([...comments, newComment]);
    setNewComment("");
  };

  return (
    <div className="post">
      {/* Post Header */}
      <div className="post-header">
        <img src={profileImg} alt={username} className="profile-img" />
        <span className="username">{username}</span>
      </div>

      {/* Post Image */}
      <div className="post-image">
        <img src={img} alt="post" />
      </div>

      {/* Post Actions */}
      <div className="post-actions">
        <FiHeart
          size={24}
          className={`like-btn ${liked ? "liked" : ""}`}
          onClick={handleLike}
        />
        <FiMessageCircle size={24} />
        <FiSend size={24} />
      </div>

      {/* Likes */}
      <div className="likes">{likeCount.toLocaleString()} likes</div>

      {/* Caption */}
      <div className="caption">
        <span className="username">{username}</span> {caption}
      </div>

      {/* Time */}
      <div className="time">{time}</div>

      {/* Comments */}
      <div className="comments">
        {comments.map((c, i) => (
          <div key={i} className="comment">
            <span className="username">user</span> {c}
          </div>
        ))}
      </div>

      {/* Add Comment */}
      <form className="comment-form" onSubmit={handleCommentSubmit}>
        <input
          type="text"
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}
