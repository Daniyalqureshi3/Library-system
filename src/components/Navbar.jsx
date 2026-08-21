import React, { useState } from 'react'
import "./Navbar.css";
import { usetheme } from '../context/Toggletheme';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApi } from '../context/Apicontext';

const Navbar = () => {
  const [search, setsearch] = useState("")
  const {state, dispatch} = usetheme();
const { state: apiState, searchBooks } = useApi();
const navigate = useNavigate();



  return (
<div className={`navbar ${state.mode ? "dark" : "light"}`}>
  <nav className="navbar-container">

    <h1 className="navbar-logo">BookVerse</h1>

    <div className="navbar-links">
      <NavLink className="nav-link" to="/">Home</NavLink>
      <NavLink className="nav-link" to="/All">All Books</NavLink>
    </div>

<div className="search-wrapper">
  <input
    className="navbar-search"
    value={search}
    onChange={(e) => {
      setsearch(e.target.value);

      if (e.target.value.trim()) {
        searchBooks(e.target.value);
      }
    }}
    onKeyDown={(e) => {
      if (e.key === "Enter" && search.trim()) {
        searchBooks(search);
        setsearch("");
        navigate("/Search");
      }
    }}
    type="text"
    placeholder="Search books..."
  />

  {search.trim() && apiState.searchResults.length > 0 && (
    <div className="search-suggestions">
      {apiState.searchResults.slice(0, 6).map((book) => (
        <div
          className="search-suggestion"
          key={book.id}
          onClick={() => {
            searchBooks(book.title);
            setsearch("");
            navigate("/Search");
          }}
        >
          <img
            src={book.formats["image/jpeg"]}
            alt={book.title}
          />

          <div>
            <h4>{book.title}</h4>
            <p>{book.authors?.[0]?.name}</p>
          </div>
        </div>
      ))}
    </div>
  )}
</div>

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
