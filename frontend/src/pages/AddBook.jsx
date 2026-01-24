import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddBook({ onBookAdded }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [bookFile, setBookFile] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !author || !category || !bookFile) {
      setMessage("Please fill in all required fields and select a file");
      setMessageType("error");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("author", author);
    formData.append("category", category);
    formData.append("description", description);
    formData.append("file", bookFile);

    try {
      setLoading(true);
      await api.post("/books", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setMessage("✅ Book added successfully!");
      setMessageType("success");
      resetForm();
      onBookAdded();
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      console.error("Error adding book:", err);
      setMessage("❌ Error adding book. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTitle("");
    setAuthor("");
    setCategory("");
    setDescription("");
    setBookFile(null);
  };

  return (
    <div className="add-book-container">
      <div className="card add-book-card">
        <div className="form-header">
          <h2>➕ Add New Book</h2>
          <button 
            onClick={() => navigate("/")}
            className="back-button"
            title="Go back to books list"
          >
            ← Back
          </button>
        </div>

        {message && <p className={`message ${messageType}`}>{message}</p>}

        <form onSubmit={handleSubmit} encType="multipart/form-data" className="add-book-form">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              type="text"
              placeholder="Enter book title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              id="author"
              type="text"
              placeholder="Enter author name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <input
              id="category"
              type="text"
              placeholder="e.g., Fiction, Science, History"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              placeholder="Enter book description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-input"
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="file">Upload File (EPUB/PDF) *</label>
            <input
              id="file"
              type="file"
              accept=".epub,.pdf"
              onChange={(e) => setBookFile(e.target.files[0])}
              required
              className="form-input file-input"
            />
            {bookFile && <p className="file-selected">📄 {bookFile.name}</p>}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
              {loading ? "Adding..." : "✨ Add Book"}
            </button>
            <button 
              type="button" 
              onClick={() => navigate("/")}
              className="btn btn-secondary btn-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBook;
