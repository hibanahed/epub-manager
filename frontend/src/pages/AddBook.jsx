import { useState } from "react";
import api from "../services/api";

function AddBook({ onBookAdded }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [bookFile, setBookFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("title", title);
  formData.append("author", author);
  formData.append("category", category);
  formData.append("description", description);
  if (bookFile) {
    formData.append("file", bookFile);
  }

  try {
    await api.post("http://127.0.0.1:8000/api/books", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    onBookAdded();
    // alert("Book added ✅");
  } catch (err) {
    console.error(err.response.data);
    alert("Error adding book ❌");
  }
};


  return (
    <div className="container">
      <h2>Add EPUB Book</h2>

      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="file"
          accept=".epub,.pdf"
          onChange={(e) => setBookFile(e.target.files[0])}
          required
        />

        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default AddBook;
