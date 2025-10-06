import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">GameX</div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}
