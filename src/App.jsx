import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import CounterPage from "./components/Counter";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/counter" element={<CounterPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route  path="/login" element={<Login/>} />
      </Routes>
    </div>
  );
}

export default App;
