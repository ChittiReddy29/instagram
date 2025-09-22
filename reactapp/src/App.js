import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import Signup from "./Pages/Signup";
import ForgotPassword from "./Pages/ForgotPassword";
import FacebookLogin from "./Pages/FacebookLogin";
import AppStore from "./Pages/AppStore";
import GooglePlay from "./Pages/GooglePlay";
import Post from "./Pages/Post";
import Search from "./Pages/Search";
import Explore from "./Pages/Explore";
import Reels from "./Pages/Reels";
import Messages from "./Pages/Messages";
import Notifications from "./Pages/Notifications";
import Profile from "./Pages/Profile";
import More from "./Pages/More";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/facebook" element={<FacebookLogin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot" element={<ForgotPassword />} />/       
      <Route path="/appstore" element={<AppStore />} />
       <Route path="/googleplay" element={<GooglePlay />} />
       <Route path="/post" element={<Post/>}/>
       <Route path="/search"element={<Search/>}/>
       <Route path="/explore"element={<Explore/>}/>
        <Route path="/reels"element={<Reels/>}/>
        <Route path="/messages"element={<Messages/>}/>
         <Route path="/notifications"element={<Notifications/>}/>
       <Route path="/profile"element={<Profile/>}/>
            <Route path="/More"element={<More/>}/>
    </Routes>
  );
}