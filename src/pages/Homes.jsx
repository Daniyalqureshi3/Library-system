import React from "react";
import { useApi } from "../context/Apicontext";
import { usetheme } from "../context/Toggletheme";
import "./Homes.css"

const Latest = () => {
  const { state, dispatch } = useApi();
  const { state: state1 } = usetheme();

const programmingBooks = state.list.filter((book) =>
  book.subjects?.some((subject) =>
    subject.toLowerCase().includes("programming")
  )
);

 return (
  <div className={state1.mode ? "dark" : "light"}>
    <h2 className="latest-title">Latest Books</h2>

    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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

    {/*  */}
        <h2 className="latest-title">Programming</h2>
    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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
    {/*  */}
            <h2 className="latest-title">Novels</h2>
    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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
    {/*  */}
            <h2 className="latest-title">Science</h2>
    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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
    {/*  */}
            <h2 className="latest-title">History</h2>
    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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
    {/*  */}
            <h2 className="latest-title">Romance</h2>
    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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
    {/*  */}
            <h2 className="latest-title">Philosophy</h2>
    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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
    {/*  */}
                <h2 className="latest-title">Mystery</h2>
    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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
    {/*  */}
            <h2 className="latest-title">Adventure</h2>
    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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
    {/*  */}
                <h2 className="latest-title">Poetry</h2>
    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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
    {/*  */}
            <h2 className="latest-title">Biology</h2>
    <div className="latest-books">
      {state.list.slice(0, 10).map((book) => (
        <div className="book-card" key={book.id}>
          <div className="book-cover">
            <img
              src={book.formats["image/jpeg"]}
              alt={book.title}
            />
          </div>

          <h3 className="book-title">{book.title}</h3>

          <p className="book-author">
            {book.authors?.[0]?.name}
          </p>

          <p className="book-subject">
            {book.subjects?.slice(0, 1)}
          </p>

          <p className="book-language">
            Language: {book.languages?.join(", ")}
          </p>

          <p className="book-reading">
            {book.formats["text/html"]
              ? "Available to Read"
              : "Not Available"}
          </p>

          <div className="book-actions">
            {book.formats["text/html"] && (
              <a
                className="read-btn"
                href={book.formats["text/html"]}
                target="_blank"
                rel="noreferrer"
              >
                Read Book
              </a>
            )}

            {book.formats["application/pdf"] && (
              <a
                className="download-btn"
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
    {/*  */}
    
  </div>
);
};

export default Latest;
