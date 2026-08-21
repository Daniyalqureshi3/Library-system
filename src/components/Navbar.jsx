import React, { useState } from 'react'
import "./Navbar.css";
import { usetheme } from '../context/Toggletheme';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApi } from '../context/Apicontext';

const Navbar = () => {
  const [search, setsearch] = useState("")
  const {state, dispatch} = usetheme();
const { searchBooks } = useApi();
const navigate = useNavigate();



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
  value={search}
  onChange={(e) => setsearch(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      searchBooks(search);
      navigate("/Search");
    }
  }}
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
