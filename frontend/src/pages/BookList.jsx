import { useEffect, useState } from "react";
import api from "../services/api";
import axios from "axios";

function BookList({ books, setBooks, loading }) {
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [editForm, setEditForm] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    file: null,
  });

  const deleteBook = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/books/${id}`);
      setMessage("✅ Book deleted successfully");
      setMessageType("success");
      setBooks(prevBooks => prevBooks.filter(book => book.id !== id));
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error(error);
      setMessage("❌ Error deleting book. Please try again.");
      setMessageType("error");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const downloadFile = (bookId) => {
    window.location.href = `http://127.0.0.1:8000/api/books/${bookId}/download`;
  };

  const startEdit = (book) => {
    setEditingId(book.id);
    setEditForm({
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description || "",
      file: null,
      currentFileName: book.file_name, // Add this to store current file
      currentFilePath: book.file_path,
    });
  };

const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ title: "", author: "", category: "", description: "", file: null, currentFileName: "", currentFilePath: "" });
  };

  const saveEdit = async (id) => {
    try {
      const formData = new FormData();
      formData.append("title", editForm.title);
      formData.append("author", editForm.author);
      formData.append("category", editForm.category);
      formData.append("description", editForm.description);
      
      if (editForm.file) {
        formData.append("file", editForm.file);
      }

      const response = await axios.post(
        `http://127.0.0.1:8000/api/books/${id}/update`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      
      setBooks(prevBooks =>
        prevBooks.map(book => (book.id === id ? response.data : book))
      );
      setEditingId(null);
      setMessage("✅ Book updated successfully");
      setMessageType("success");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error(error);
      setMessage("❌ Error updating book. Please try again.");
      setMessageType("error");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setEditForm(prev => ({ ...prev, file }));
  };

  return (
    <div className="card books-card">
      <h2>📖 Your Books Collection</h2>

      {message && <p className={`message ${messageType}`}>{message}</p>}

      {loading && <p className="loading-text">⏳ Loading books...</p>}

      {!loading && books.length === 0 && <p className="empty-state">📚 No books yet. Add your first book above!</p>}

      <ul className="book-list">
        {books.map((book) => (
          <div key={book.id} className="book-item">
            {editingId === book.id ? (
              <div className="edit-form">
                <input
                  type="text"
                  name="title"
                  value={editForm.title}
                  onChange={handleEditChange}
                  placeholder="Title"
                  style={{ display: "block", marginBottom: "8px", width: "100%", padding: "5px" }}
                />
                <input
                  type="text"
                  name="author"
                  value={editForm.author}
                  onChange={handleEditChange}
                  placeholder="Author"
                  style={{ display: "block", marginBottom: "8px", width: "100%", padding: "5px" }}
                />
                <input
                  type="text"
                  name="category"
                  value={editForm.category}
                  onChange={handleEditChange}
                  placeholder="Category"
                  style={{ display: "block", marginBottom: "8px", width: "100%", padding: "5px" }}
                />
                <textarea
                  name="description"
                  value={editForm.description}
                  onChange={handleEditChange}
                  placeholder="Description"
                  style={{ display: "block", marginBottom: "8px", width: "100%", padding: "5px" }}
                />
  <p style={{ fontSize: "0.85em", color: "#666", marginBottom: "4px" }}>
    Current file: <strong>{editForm.currentFileName}</strong>
  </p>
  <label 
    htmlFor="file-input"
    style={{
      fontSize: "0.85em",
      color: "#999",
      display: "block",
      marginBottom: "8px"
    }}
  >
    Replace with new file (optional):
  </label>
  <button
  onClick={() => document.getElementById('file-input').click()}
  className="book-btn primary"
  style={{ marginRight: "5px"}}
>
  Choose File
</button>
  <input
    id="file-input"
    type="file"
    name="file"
    onChange={handleFileChange}
    accept=".epub,.pdf"
    style={{ display: "none" }}
  />
  {editForm.file && (
    <p style={{ fontSize: "0.85em", color: "#4CAF50", marginBottom: "8px", marginTop: "8px" }}>
      ✓ New file selected: {editForm.file.name}
    </p>
  )}
                <button
                  onClick={() => saveEdit(book.id)}
                  className="book-btn primary"
                  style={{ marginRight: "5px" }}
                >
                  Save
                </button>
                <button onClick={cancelEdit} className="book-btn danger">
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <div className="book-header">
                  <div>
                    <h3 className="book-title">{book.title}</h3>
                    <p className="book-meta">by <strong>{book.author}</strong> • {book.category}</p>
                  </div>
                </div>
                {book.description && (
                  <p className="book-description">{book.description}</p>
                )}
                {book.file_name && (
                  <p className="book-file">📄 File: {book.file_name}</p>
                )}
                <div className="book-actions">
                  <button
                    onClick={() => downloadFile(book.id)}
                    className="book-btn primary"
                  >
                    Download
                  </button>

                  <button
                    onClick={() => startEdit(book)}
                    className="book-btn success"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteBook(book.id)}
                    className="book-btn danger"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </ul>
    </div>
  );
}

export default BookList;