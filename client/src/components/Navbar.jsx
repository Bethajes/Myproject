import React from "react";
import { Link, NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  fontWeight: isActive ? "700" : "500",
  textDecoration: isActive ? "underline" : "none",
  marginRight: "1rem",
});

export default function Navbar() {
  return (
    <nav>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 0" }}>
        <Link to="/" style={{ fontWeight: 800, fontSize: 18 }}>🎓 TutorPro</Link>
        <div>
          <NavLink to="/" style={linkStyle}>Home</NavLink>
          <NavLink to="/about" style={linkStyle}>About</NavLink>
          <NavLink to="/booking" style={linkStyle}>Booking</NavLink>
          <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
        </div>
      </div>
    </nav>
  );
}
