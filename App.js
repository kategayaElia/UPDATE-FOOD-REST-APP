import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";

import DailyMenu from "./pages/DailyMenu"; // ✅ add this line

import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <h1>🍽️ TimoFood Restaurant</h1>
          <nav className="navbar">
            <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""} end>
              Home
            </NavLink>
            <NavLink to="/menu" className={({ isActive }) => isActive ? "active" : ""}>
              Weekly Menu
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
              About
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
              Contact
            </NavLink>
            <NavLink to="/daily-menu" className={({ isActive }) => isActive ? "active" : ""}>
            Daily Menu
            </NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/daily-menu" element={<DailyMenu />} />
          </Routes>
        </main>

        <footer>
          <p>© 2025 TimoFood Restaurant | All Rights Reserved</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;