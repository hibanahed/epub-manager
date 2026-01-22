import { useEffect, useState } from "react";
import api from "./services/api"; 
import AddBook from "./pages/AddBook";
import BookList from "./pages/BookList";
import "./styles.css";

function App() {
  const [books, setBooks] = useState([]);
  const fetchBooks = async () => {
    const res = await api.get("/books");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);
  return (
    <div>
      <h1>EPUB Book Management</h1>

      {/* ADD BOOK FORM */}
      <AddBook onBookAdded={fetchBooks} />

      <hr />

      {/* BOOK LIST */}
      <BookList books={books} setBooks={setBooks} />
    </div>
  );
}

export default App;
