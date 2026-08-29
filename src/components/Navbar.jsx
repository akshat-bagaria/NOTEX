import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav>
      <NavLink to="/" end className="logo" style={{ color: "white", textDecoration: "none" }}>
        NoteX
      </NavLink>
      <ul>
        <li>
          <NavLink to="/" end style={({ isActive }) => ({
            color: isActive ? "#c06c84" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal"
          })}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" style={({ isActive }) => ({
            color: isActive ? "#c06c84" : "white",
            textDecoration: "none",
            fontWeight: isActive ? "bold" : "normal"
          })}>
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar