
// import React, { useState } from "react";
// import "./Notifications.css";
// import { FiHeart } from "react-icons/fi";
// import { MdOutlineChatBubbleOutline } from "react-icons/md";
// import { RiMessengerLine } from "react-icons/ri";
// import { FaUserPlus } from "react-icons/fa";

// export default function Notifications() {
//   const [notifications, setNotifications] = useState([
//     { id: 1, type: "like", user: "guts", text: "liked your post", time: "2m" },
//     { id: 2, type: "comment", user: "casca", text: "commented: Nice shot!", time: "5m" },
//     { id: 3, type: "message", user: "griffith", text: "sent you a message", time: "10m" },
//     { id: 4, type: "follow", user: "puck", text: "started following you", time: "30m" },
//   ]);

//   const renderIcon = (type) => {
//     switch (type) {
//       case "like":
//         return <FiHeart className="notif-icon like" />;
//       case "comment":
//         return <MdOutlineChatBubbleOutline className="notif-icon comment" />;
//       case "message":
//         return <RiMessengerLine className="notif-icon message" />;
//       case "follow":
//         return <FaUserPlus className="notif-icon follow" />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="notifications-container">
//       <h3>Notifications</h3>
//       {notifications.length > 0 ? (
//         <ul className="notifications-list">
//           {notifications.map((notif) => (
//             <li key={notif.id} className="notification-item">
//               {renderIcon(notif.type)}
//               <div className="notification-text">
//                 <strong>@{notif.user}</strong> {notif.text}
//                 <span className="time">{notif.time}</span>
//               </div>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p className="no-notifications">No notifications yet</p>
//       )}
//     </div>
//   );
// }
import React, { useState } from "react";
import "./Notifications.css";
import { FiHeart } from "react-icons/fi";
import { MdOutlineChatBubbleOutline } from "react-icons/md";
import { RiMessengerLine } from "react-icons/ri";
import { FaUserPlus } from "react-icons/fa";

export default function Notifications() {
  const [notifications] = useState([
    {
      id: 1,
      type: "like",
      user: "mr reddy garu",
      text: "liked your post",
      time: "2m",
      avatar: "/images/loki.png",
      post: "/images/modi.jpg",
    },
    {
      id: 2,
      type: "comment",
      user: "sai reddy",
      text: "commented: Nice shot!",
      time: "5m",
      avatar: "/images/ras.jpg",
      post: "/images/loki.png",
    },
    {
      id: 3,
      type: "message",
      user: "NTR",
      text: "sent you a message",
      time: "10m",
      avatar: "/images/ntr1.jpg",
    },
    {
      id: 4,
      type: "follow",
      user: "AA",
      text: "started following you",
      time: "30m",
      avatar: "/images/aa.jpg",
    },
  ]);

  const renderAction = (notif) => {
    switch (notif.type) {
      case "like":
      case "comment":
        return (
          <img
            src={notif.post}
            alt="post"
            className="notif-post-thumb"
          />
        );
      case "follow":
        return <button className="follow-btn">Follow</button>;
      default:
        return null;
    }
  };

  return (
    <div className="notifications-container">
      <h3>Notifications</h3>
      <ul className="notifications-list">
        {notifications.map((notif) => (
          <li key={notif.id} className="notification-item">
            <img src={notif.avatar} alt={notif.user} className="notif-avatar" />
            <div className="notification-text">
              <span>
                <strong>@{notif.user}</strong> {notif.text}
              </span>
              <span className="time">{notif.time}</span>
            </div>
            <div className="notif-action">{renderAction(notif)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
