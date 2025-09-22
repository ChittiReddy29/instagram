// import React, { useState } from "react";
// import "./Messages.css";

// export default function Messages() {
//   const [chats, setChats] = useState([
//     { id: 1, name: "Lokesh", messages: ["Hey!", "How are you?"], newMessage: "" },
//     { id: 2, name: "Sai", messages: ["Hi!", "Let's meet up."], newMessage: "" },
//   ]);

//   const [activeChat, setActiveChat] = useState(null);

//   const handleSend = (id) => {
//     setChats((prevChats) =>
//       prevChats.map((chat) =>
//         chat.id === id && chat.newMessage.trim()
//           ? {
//               ...chat,
//               messages: [...chat.messages, chat.newMessage],
//               newMessage: "",
//             }
//           : chat
//       )
//     );
//   };

//   return (
//     <div className="messages-container">
//       <div className="chat-list">
//         <h3>Messages</h3>
//         {chats.map((chat) => (
//           <div
//             key={chat.id}
//             className={`chat-item ${activeChat === chat.id ? "active" : ""}`}
//             onClick={() => setActiveChat(chat.id)}
//           >
//             {chat.name}
//           </div>
//         ))}
//       </div>

//       <div className="chat-window">
//         {activeChat ? (
//           <>
//             <div className="chat-header">
//               <h4>
//                 {chats.find((c) => c.id === activeChat)?.name}
//               </h4>
//             </div>
//             <div className="chat-messages">
//               {chats
//                 .find((c) => c.id === activeChat)
//                 ?.messages.map((msg, index) => (
//                   <div key={index} className="message">
//                     {msg}
//                   </div>
//                 ))}
//             </div>
//             <div className="chat-input">
//               <input
//                 type="text"
//                 placeholder="Type a message..."
//                 value={chats.find((c) => c.id === activeChat)?.newMessage || ""}
//                 onChange={(e) =>
//                   setChats((prevChats) =>
//                     prevChats.map((chat) =>
//                       chat.id === activeChat
//                         ? { ...chat, newMessage: e.target.value }
//                         : chat
//                     )
//                   )
//                 }
//                 onKeyDown={(e) => e.key === "Enter" && handleSend(activeChat)}
//               />
//               <button onClick={() => handleSend(activeChat)}>Send</button>
//             </div>
//           </>
//         ) : (
//           <div className="no-chat">Select a chat to start messaging</div>
//         )}
//       </div>
//     </div>
//   );
// }
// import React, { useState } from "react";
// import "./Messages.css";
// import { FiEdit2 } from "react-icons/fi";
// import { FiPhone, FiVideo, FiInfo } from "react-icons/fi";

// export default function Messages() {
//   const [chats, setChats] = useState([
//     {
//       id: 1,
//       name: "Lokesh",
//       avatar: "/images/loki.png",
//       lastMessage: "Hey, how are you?",
//       time: "9m",
//       messages: ["Bathika Una broo"],
//       newMessage: "",
//     },
//     {
//       id: 2,
//       name: "Sai",
//       avatar: "/images/Gym.jpg",
//       lastMessage: "Gym ki velladham annaya.",
//       time: "4h",
//       messages: ["Gym."],
//       newMessage: "Akkada unav",
//     },
//         {
//       id: 3,
//       name: "Shiva",
//       avatar: "/images/shiva.png",
//       lastMessage: "Hi Raa.",
//       time: "4h",
//       messages: ["Beach ki Podham raa."],
//       newMessage: "Nevu aa late uu",
//     },
//   ]);

//   const [activeChat, setActiveChat] = useState(null);

//   const handleSend = (id) => {
//     setChats((prevChats) =>
//       prevChats.map((chat) =>
//         chat.id === id && chat.newMessage.trim()
//           ? {
//               ...chat,
//               messages: [...chat.messages, chat.newMessage],
//               lastMessage: chat.newMessage,
//               newMessage: "",
//             }
//           : chat
//       )
//     );
//   };

//   return (
//     <div className="messages-container">
//       {/* Left Sidebar */}
//       <div className="chat-list">
//         <div className="chat-list-header">
//           <h3>Direct</h3>
//           <button className="new-message-btn">
//             <FiEdit2 size={20} />
//           </button>
//         </div>

//         <div className="chat-tabs">
//           <span className="active">PRIMARY</span>
//           <span>GENERAL</span>
//         </div>

//         <div className="chat-items">
//           {chats.map((chat) => (
//             <div
//               key={chat.id}
//               className={`chat-item ${activeChat === chat.id ? "active" : ""}`}
//               onClick={() => setActiveChat(chat.id)}
//             >
//               <img src={chat.avatar} alt={chat.name} className="chat-avatar" />
//               <div className="chat-info">
//                 <p className="chat-name">{chat.name}</p>
//                 <p className="chat-last">
//                   {chat.lastMessage} · {chat.time}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Right Chat Window */}
//       <div className="chat-window">
//         {activeChat ? (
//           <>
//             <div className="chat-header">
//               <div className="chat-header-info">
//                 <img
//                   src={chats.find((c) => c.id === activeChat)?.avatar}
//                   alt="avatar"
//                   className="chat-header-avatar"
//                 />
//                 <h4>{chats.find((c) => c.id === activeChat)?.name}</h4>
//               </div>
//               <div className="chat-header-icons">
//                 <FiPhone size={20} className="icon" />
//                 <FiVideo size={20} className="icon" />
//                 <FiInfo size={20} className="icon" />
//               </div>
//             </div>

//             <div className="chat-messages">
//               {chats
//                 .find((c) => c.id === activeChat)
//                 ?.messages.map((msg, index) => (
//                   <div
//                     key={index}
//                     className={`message ${
//                       index % 2 === 0 ? "sent" : "received"
//                     }`}
//                   >
//                     {msg}
//                   </div>
//                 ))}
//             </div>

//             <div className="chat-input">
//               <input
//                 type="text"
//                 placeholder="Message..."
//                 value={chats.find((c) => c.id === activeChat)?.newMessage || ""}
//                 onChange={(e) =>
//                   setChats((prevChats) =>
//                     prevChats.map((chat) =>
//                       chat.id === activeChat
//                         ? { ...chat, newMessage: e.target.value }
//                         : chat
//                     )
//                   )
//                 }
//                 onKeyDown={(e) => e.key === "Enter" && handleSend(activeChat)}
//               />
//               <button onClick={() => handleSend(activeChat)}>Send</button>
//             </div>
//           </>
//         ) : (
//           <div className="no-chat">
//             <div className="no-chat-content">
//               <div className="no-chat-icon">✈️</div>
//               <h2>Your Messages</h2>
//               <p>Send private photos and messages to a friend or group.</p>
//               <button className="send-btn">Send Message</button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
import React, { useState, useRef } from "react";
import "./Messages.css";
import { FiEdit2, FiPhone, FiVideo, FiInfo } from "react-icons/fi";

export default function Messages() {
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "Lokesh",
      avatar: "/images/loki.png",
      lastMessage: "Hey, how are you?",
      time: "9m",
      messages: ["Bathika Una broo"],
      newMessage: "",
    },
    {
      id: 2,
      name: "Sai",
      avatar: "/images/Gym.jpg",
      lastMessage: "Gym ki velladham annaya.",
      time: "4h",
      messages: ["Gym."],
      newMessage: "Akkada unav",
    },
    {
      id: 3,
      name: "Shiva",
      avatar: "/images/shiva.png",
      lastMessage: "Hi Raa.",
      time: "4h",
      messages: ["Beach ki Podham raa."],
      newMessage: "Nevu aa late uu",
    },
  ]);

  const [activeChat, setActiveChat] = useState(null);

  // 🎤 Voice recording state
  const [recording, setRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const audioChunks = useRef([]);

  const handleSend = (id) => {
    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === id && chat.newMessage.trim()
          ? {
              ...chat,
              messages: [...chat.messages, chat.newMessage],
              lastMessage: chat.newMessage,
              newMessage: "",
            }
          : chat
      )
    );
  };

  // Start voice recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      setMediaRecorder(recorder);
      audioChunks.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunks.current.push(event.data);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: "audio/webm" });
        const audioURL = URL.createObjectURL(audioBlob);

        // Save audio as message
        if (activeChat) {
          setChats((prevChats) =>
            prevChats.map((chat) =>
              chat.id === activeChat
                ? {
                    ...chat,
                    messages: [...chat.messages, { audio: audioURL }],
                    lastMessage: "🎤 Voice Message",
                  }
                : chat
            )
          );
        }
      };

      recorder.start();
      setRecording(true);
    } catch (err) {
      console.error("Microphone access denied:", err);
      alert("Please allow microphone access to record voice messages.");
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setRecording(false);
    }
  };

  return (
    <div className="messages-container">
      {/* Left Sidebar */}
      <div className="chat-list">
        <div className="chat-list-header">
          <h3>Direct</h3>
          <button className="new-message-btn">
            <FiEdit2 size={20} />
          </button>
        </div>

        <div className="chat-tabs">
          <span className="active">PRIMARY</span>
          <span>GENERAL</span>
        </div>

        <div className="chat-items">
          {chats.map((chat) => (
            <div
              key={chat.id}
              className={`chat-item ${activeChat === chat.id ? "active" : ""}`}
              onClick={() => setActiveChat(chat.id)}
            >
              <img src={chat.avatar} alt={chat.name} className="chat-avatar" />
              <div className="chat-info">
                <p className="chat-name">{chat.name}</p>
                <p className="chat-last">
                  {chat.lastMessage} · {chat.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Chat Window */}
      <div className="chat-window">
        {activeChat ? (
          <>
            <div className="chat-header">
              <div className="chat-header-info">
                <img
                  src={chats.find((c) => c.id === activeChat)?.avatar}
                  alt="avatar"
                  className="chat-header-avatar"
                />
                <h4>{chats.find((c) => c.id === activeChat)?.name}</h4>
              </div>
              <div className="chat-header-icons">
                <FiPhone size={20} className="icon" />
                <FiVideo size={20} className="icon" />
                <FiInfo size={20} className="icon" />
              </div>
            </div>

            <div className="chat-messages">
              {chats
                .find((c) => c.id === activeChat)
                ?.messages.map((msg, index) =>
                  typeof msg === "string" ? (
                    <div
                      key={index}
                      className={`message ${
                        index % 2 === 0 ? "sent" : "received"
                      }`}
                    >
                      {msg}
                    </div>
                  ) : msg.audio ? (
                    <div
                      key={index}
                      className={`message ${
                        index % 2 === 0 ? "sent" : "received"
                      }`}
                    >
                      <audio controls src={msg.audio}></audio>
                    </div>
                  ) : null
                )}
            </div>

            <div className="chat-input">
              <input
                type="text"
                placeholder="Message..."
                value={chats.find((c) => c.id === activeChat)?.newMessage || ""}
                onChange={(e) =>
                  setChats((prevChats) =>
                    prevChats.map((chat) =>
                      chat.id === activeChat
                        ? { ...chat, newMessage: e.target.value }
                        : chat
                    )
                  )
                }
                onKeyDown={(e) => e.key === "Enter" && handleSend(activeChat)}
              />
              <button onClick={() => handleSend(activeChat)}>Send</button>

              {/* 🎙️ Voice Message Buttons */}
              {!recording ? (
                <button className="voice-btn" onClick={startRecording}>
                  🎙️
                </button>
              ) : (
                <button className="voice-btn recording" onClick={stopRecording}>
                  ⏹
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="no-chat">
            <div className="no-chat-content">
              <div className="no-chat-icon"></div>
              <h2>Your Messages</h2>
              <p>Send private photos and messages to a friend or group.</p>
              <button className="send-btn">Send Message</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
