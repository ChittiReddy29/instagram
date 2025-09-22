// import React from "react";
// import "./StoryBar.css";

// export default function StoryBar() {
//   const stories = [
//     { username: "Alluarjun", img: "/images/aa.jpg" },
//     { username: "ntr1", img: "/images/ntr1.jpg" },
//     { username: "modi", img: "/images/modi.jpg" },
//     // { username: "david", img: "/Pictures/story4.jpg" },
//   ];

//   return (
//     <div className="story-bar">
//       {stories.map((story, index) => (
//         <div key={index} className="story">
//           <img src={story.img} alt={story.username} className="story-img" />
//           <p className="story-username">{story.username}</p>
//         </div>
//       ))}
//     </div>
//   );
// }
// import React, { useState } from "react";
// import "./StoryBar.css";

// export default function StoryBar() {
//   const stories = [
//     {
//       username: "Alluarjun",
//       items: [
//         { type: "image", src: "/images/aa.jpg" },
//         { type: "video", src: "/images/video.mp4" },
//       ],
//     },
//     {
//       username: "ntr1",
//       items: [
//         { type: "image", src: "/images/ntr1.jpg" },
//         { type: "video", src: "/videos/reel2.mp4" },
//       ],
//     },
//     {
//       username: "modi",
//       items: [
//         { type: "image", src: "/images/modi.jpg" },
//         { type: "image", src: "/images/aa.jpg" },
//       ],
//     },
//   ];

//   const [activeStory, setActiveStory] = useState(null);
//   const [storyIndex, setStoryIndex] = useState(0);

//   const handleNext = () => {
//     if (activeStory && storyIndex < activeStory.items.length - 1) {
//       setStoryIndex(storyIndex + 1);
//     } else {
//       setActiveStory(null); // close if no more
//     }
//   };

//   const handlePrev = () => {
//     if (activeStory && storyIndex > 0) {
//       setStoryIndex(storyIndex - 1);
//     }
//   };

//   return (
//     <>
//       {/* Story bar */}
//       <div className="story-bar">
//         {stories.map((story, index) => (
//           <div
//             key={index}
//             className="story"
//             onClick={() => {
//               setActiveStory(story);
//               setStoryIndex(0);
//             }}
//           >
//             <img
//               src={story.items[0].src}
//               alt={story.username}
//               className="story-img"
//             />
//             <p className="story-username">{story.username}</p>
//           </div>
//         ))}
//       </div>

//       {/* Story viewer */}
//       {activeStory && (
//         <div className="story-viewer">
//           <div className="story-content">
//             {activeStory.items[storyIndex].type === "image" ? (
//               <img
//                 src={activeStory.items[storyIndex].src}
//                 alt="story"
//                 className="story-full"
//               />
//             ) : (
//               <video
//                 src={activeStory.items[storyIndex].src}
//                 className="story-full"
//                 autoPlay
//                 controls
//               />
//             )}
//           </div>
//           <button className="close-btn" onClick={() => setActiveStory(null)}>
//             ✕
//           </button>
//           <button className="prev-btn" onClick={handlePrev}>
//             ‹
//           </button>
//           <button className="next-btn" onClick={handleNext}>
//             ›
//           </button>
//         </div>
//       )}
//     </>
//   );
// }
import React, { useState, useEffect } from "react";
import "./StoryBar.css";

export default function StoryBar() {
  const stories = [
    {
      username: "Alluarjun",
      items: [
        { type: "image", src: "/images/aa.jpg" },
        { type: "video", src: "/images/puspa.mp4" },
        { type: "video", src: "/images/god.mp4" },
      ],
    },
    {
      username: "ntr1",
      items: [
        { type: "image", src: "/images/ntr1.jpg" },
        { type: "video", src: "/videos/reel2.mp4" },
        { type: "image", src: "/images/modi.jpg" },
      ],
    },
    {
      username: "modi",
      items: [
        { type: "image", src: "/images/modi.jpg" },
        { type: "image", src: "/images/aa.jpg" },
        { type: "video", src: "/videos/reel1.mp4" },
      ],
    },
  ];

  const [activeStory, setActiveStory] = useState(null);
  const [storyIndex, setStoryIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Auto-play logic
  useEffect(() => {
    if (activeStory) {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleNext();
            return 0;
          }
          return prev + 2; // 2% every 100ms → ~5s total
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [activeStory, storyIndex]);

  const handleNext = () => {
    if (activeStory && storyIndex < activeStory.items.length - 1) {
      setStoryIndex(storyIndex + 1);
    } else {
      setActiveStory(null);
    }
  };

  const handlePrev = () => {
    if (activeStory && storyIndex > 0) {
      setStoryIndex(storyIndex - 1);
    }
  };

  return (
    <>
      {/* Story bar */}
      <div className="story-bar">
        {stories.map((story, index) => (
          <div
            key={index}
            className="story"
            onClick={() => {
              setActiveStory(story);
              setStoryIndex(0);
            }}
          >
            <img
              src={story.items[0].src}
              alt={story.username}
              className="story-img"
            />
            <p className="story-username">{story.username}</p>
          </div>
        ))}
      </div>

      {/* Story viewer */}
      {activeStory && (
        <div className="story-viewer">
          {/* Progress bars */}
          <div className="progress-container">
            {activeStory.items.map((_, idx) => (
              <div
                key={idx}
                className={`progress-bar ${idx < storyIndex ? "filled" : ""}`}
                style={{
                  width:
                    idx === storyIndex
                      ? `${progress}%`
                      : idx < storyIndex
                      ? "100%"
                      : "0%",
                }}
              ></div>
            ))}
          </div>

          {/* Content */}
          <div className="story-content">
            {activeStory.items[storyIndex].type === "image" ? (
              <img
                src={activeStory.items[storyIndex].src}
                alt="story"
                className="story-full"
              />
            ) : (
              <video
                src={activeStory.items[storyIndex].src}
                className="story-full"
                autoPlay
                muted
              />
            )}
          </div>

          {/* Controls */}
          <button className="close-btn" onClick={() => setActiveStory(null)}>
            ✕
          </button>
          <button className="prev-btn" onClick={handlePrev}>
            ‹
          </button>
          <button className="next-btn" onClick={handleNext}>
            ›
          </button>
        </div>
      )}
    </>
  );
}
