import React, { useEffect, useState } from "react";
import axios from "axios";

function BookManagement({ goBack }) {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    tittle: "",
    author: "",
    price: "",
    category: "",
    stockCount: ""
  });
  const [msg, setMsg] = useState("");

  // Fetch all books on load
  function fetchBooks() {
    axios.get("http://localhost:8080/books")
      .then(res => setBooks(Array.isArray(res.data) ? res.data : []))
      .catch(() => setMsg("Failed to load books."));
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle form submit for adding a new book
  function handleSubmit(e) {
    e.preventDefault();
    axios.post("http://localhost:8080/books", {
      ...form,
      price: Number(form.price),
      stockCount: Number(form.stockCount)
    })
    .then(() => {
      setMsg("Book added successfully!");
      setForm({ tittle: "", author: "", price: "", category: "", stockCount: "" });
      fetchBooks();
    })
    .catch(() => setMsg("Failed to add book."));
  }

  // Handle book delete
  function deleteBook(id) {
    axios.delete(`http://localhost:8080/books/${id}`)
      .then(() => {
        setMsg("Book deleted.");
        fetchBooks();
      })
      .catch(() => setMsg("Delete failed!"));
  }

  return (
    <div className="bookstore-app">
      <div className="app-header">
        <h1>📚 Book Management</h1>
        <div className="subtitle">Admin - Add, view, and delete books</div>
      </div>
      <div className="main-content">
        <button className="btn btn-back" onClick={goBack}>← Back to Dashboard</button>
        {msg && (
          <div className={`alert ${msg.includes("success") ? "alert-success" : "alert-error"}`}>{msg}</div>
        )}

        <form onSubmit={handleSubmit} className="form-section">
          <h3>Add a New Book</h3>
          <div className="form-grid">
            <input required placeholder="Title"
              value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
            />
            <input required placeholder="Author"
              value={form.author} onChange={e => setForm({ ...form, author: e.target.value })}
            />
            <input required type="number" min={1} placeholder="Price"
              value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
            />
            <input required placeholder="Category"
              value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
            />
            <input required type="number" min={0} placeholder="Stock"
              value={form.stockCount} onChange={e => setForm({ ...form, stockCount: e.target.value })}
            />
            <button type="submit" className="btn btn-primary" style={{marginTop:"10px"}}>
              ➕ Add Book
            </button>
          </div>
        </form>

        {books.length === 0 ? (
          <div className="empty-state">
            <span className="icon">📚</span>
            <h3>No books available</h3>
            <p>Add new books to manage your inventory.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {books.map(b => (
                  <tr key={b.id}>
                    <td><strong>{b.tittle}</strong></td>
                    <td>{b.author}</td>
                    <td>{b.category}</td>
                    <td>₹{b.price}</td>
                    <td>{b.stockCount}</td>
                    <td>
                      <button className="btn btn-danger" onClick={() => deleteBook(b.id)}>
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookManagement;