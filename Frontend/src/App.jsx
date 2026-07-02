import { useState } from 'react'
import {Routes, Route} from "react-router-dom"
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Jobs from "./pages/Jobs";
import Profile from "./pages/Profile";
import NotFound from './pages/NotFound';
import Navbar from './Navbar';
import AddJob from "./pages/AddJob";
import EditJob from './pages/EditJob';


function App() {
  return (
    <>
      <Navbar/> 
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/jobs" element={<Jobs />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/add-job" element={<AddJob />} />

        <Route path="/edit-job/:id" element={<EditJob />} />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </>
  );
}

export default App;
