import React from 'react'
import "./Navbar.css";
import { usetheme } from '../context/Toggletheme';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const {state, dispatch} = usetheme();
  return (
<div className={`navbar ${state.mode ? "dark" : "light"}`}>
  <nav className="navbar-container">

    <h1 className="navbar-logo">BookVerse</h1>

    <div className="navbar-links">
      <NavLink className="nav-link" to="/">Home</NavLink>
      <NavLink className="nav-link" to="/All">All Books</NavLink>
    </div>

    <input
      className="navbar-search"
      type="text"
      placeholder="Search here"
    />

    <button
      className="theme-toggle"
      onClick={() =>
        dispatch({
          type: "TOGGLEMODE"
        })
      }
    >
      {state.mode ? "☀ Light Mode" : "🌙 Dark Mode"}
    </button>

  </nav>
</div>
  )
}

export default Navbar
