import React, { useState } from 'react'
import { usetheme } from '../context/Toggletheme'
import { useApi } from '../context/Apicontext'
import { useNavigate } from 'react-router-dom'
import "./Search.css"

const Search = () => {
    const {state:state3} = usetheme()
    const {state, } = useApi();
    const navigate = useNavigate();
    const [selectedBook, setSelectedBook] =useState(null)

 return (
 <div className={`search-page ${state3.mode ? "dark" : "light"}`}>

  {selectedBook && (
    <div className="featured-book">
      <div className="featured-book-cover">
        <img
          src={selectedBook.formats["image/jpeg"]}
          alt={selectedBook.title}
        />
      </div>

      <div className="featured-book-info">
        <h1>{selectedBook.title}</h1>

        <p className="featured-book-author">
          {selectedBook.authors?.[0]?.name}
        </p>

        <p className="featured-book-subject">
          {selectedBook.subjects?.slice(0, 1)}
        </p>

        <p className="featured-book-language">
          Language: {selectedBook.languages?.join(", ")}
        </p>

        {selectedBook.formats["text/html"] && (
          <a
            className="featured-read-btn"
            href={selectedBook.formats["text/html"]}
            target="_blank"
            rel="noreferrer"
          >
            Read Book
          </a>
        )}
      </div>
    </div>
  )}

  <h2 className="search-results-title">Search Results</h2>

  <div className="search-books-grid">
    {state.searchResults.map((book) => (
      <div
        className="search-book-card"
        key={book.id}
        onClick={() => setSelectedBook(book)}
      >
        <div className="search-book-cover">
          <img
            src={book.formats["image/jpeg"]}
            alt={book.title}
          />
        </div>

        <h3 className="search-book-title">{book.title}</h3>

        <p className="search-book-author">
          {book.authors?.[0]?.name}
        </p>

        <p className="search-book-subject">
          {book.subjects?.slice(0, 1)}
        </p>

        <p className="search-book-language">
          Language: {book.languages?.join(", ")}
        </p>

        <p className="search-book-reading">
          {book.formats["text/html"]
            ? "Available to Read"
            : "Not Available"}
        </p>

        <div className="search-book-actions">
          {book.formats["text/html"] && (
            <a
              className="search-read-btn"
              href={book.formats["text/html"]}
              target="_blank"
              rel="noreferrer"
            >
              Read Book
            </a>
          )}

          {book.formats["application/pdf"] && (
            <a
              className="search-download-btn"
              href={book.formats["application/pdf"]}
              target="_blank"
              rel="noreferrer"
            >
              Download PDF
            </a>
          )}
        </div>
      </div>
    ))}
  </div>

</div>
)
}

export default Search

