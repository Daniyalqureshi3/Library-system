import React, { useEffect } from 'react'
import { usetheme } from '../context/Toggletheme'
import { useApi } from '../context/Apicontext';
import "./All.css"
import { useState } from 'react';

const All = () => {
    const {state} = usetheme();
    const {state:state2, getAllBooks } = useApi();
    const [visible, setvisible] = useState(20);
    const [loading, setloading] = useState(false)

const show = () => {
  setloading(true);

  setTimeout(() => {
    setvisible(prev=> prev + 30);
    setloading(false);
  }, 2000);
};
useEffect(()=>{
  getAllBooks()
},[]);


    
  return (
  <div className={`all-main ${state.mode ? "dark" : "light"}`}>
    <h1 className="all-title">ALL BOOKS</h1>

    <div className="all-books-grid">
      {state2.all.slice(0, visible).map((book) => (
        <div className="all-book-card" key={book.id}>
          <div className="all-book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="all-book-title">{book.title}</h3>

          <p className="all-book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="all-book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="all-book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="all-book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="all-book-actions">
            {book.formats["text/html"] && (
              <a
                className="all-read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="all-download-btn"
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
{loading ? (
  <p className="loading">Loading...</p>
) : (
  <button onClick={show}>
    See More
  </button>
)}
  </div>
)
}

export default All
