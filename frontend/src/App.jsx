import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import api from "./services/api"; 
import AddBook from "./pages/AddBook";
import BookList from "./pages/BookList";
import Navigation from "./components/Navigation";
import "./styles.css";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/books");
      setBooks(res.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching books:", err);
      setError("Failed to load books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1>📚 EPUB Book Management</h1>
          <p className="subtitle">Manage your digital library</p>
        </header>

        <Navigation />

        <main className="app-main">
          {error && <div className="error-banner">{error}</div>}

          <Routes>
            <Route 
              path="/" 
              element={<BookList books={books} setBooks={setBooks} loading={loading} />} 
            />
            <Route 
              path="/add" 
              element={<AddBook onBookAdded={fetchBooks} />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
