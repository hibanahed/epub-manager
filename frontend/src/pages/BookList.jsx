import { useEffect, useState } from "react";
import api from "../services/api";
import axios from "axios";

function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get("/books").then((res) => setBooks(res.data));
  }, []);

const deleteBook = async (id) => {
  try {
    await axios.delete(`http://127.0.0.1:8000/api/books/${id}`);
    alert("Book deleted");

    // refresh list
    fetchBooks();
  } catch (error) {
    console.error(error);
    alert("Failed to delete book");
  }
};

  return (
    <div className="container">
      <h2>Books</h2>

      {books.length === 0 && <p>No books found</p>}

      <ul className="book-list">
        {books.map((book) => (
          <div key={book.id} style={{ border: "3px solid #91d29c", marginBottom: "10px", padding: "10px", borderRadius: "5px" }}>
            <strong>{book.title}</strong> — {book.author}
            {/* <br /> */}
            <div className="book-actions">
              <button
                onClick={() => window.open(`http://127.0.0.1:8000/storage/${book.epub_path}`, "_blank")}
                className="book-btn primary"
              >
              Download
            </button>

            <button
              onClick={() => deleteBook(book.id)}
              className="book-btn danger"
            >
              Delete
            </button>
          </div>



          </div>
        ))}
      </ul>
    </div>
  );
}

export default BookList;
