

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./pages/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Special from "./pages/Special";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Upload from "./pages/Upload";   // ✅ Import upload page

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-[#0c0207] to-[#1a0610] font-sans text-white">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/special" element={<Special />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Upload Route */}
          <Route path="/upload" element={<Upload />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
