import React, { useEffect, useState } from "react";
import axios from "axios";

function BrowseBooks({ goBack }) {
  const [books, setBooks] = useState([]);
  const [cat, setCat] = useState("");
  const [msg, setMsg] = useState("");

  function fetchBooks() {
    let url = "http://localhost:8080/books";
    if (cat) url += `?category=${cat}`;
    axios.get(url)
      .then(res => setBooks(Array.isArray(res.data) ? res.data : []))
      .catch(() => {
        setBooks([]);
        setMsg("Failed to load books. Please try again.");
      });
  }

  useEffect(() => { fetchBooks(); }, [cat]);

  function addToCart(book) {
    if (book.stockCount <= 0) {
      setMsg("Sorry, this book is out of stock.");
      return;
    }
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const found = cart.find(i => i.id === book.id);
    if (found) {
      found.quantity += 1;
    } else {
      cart.push({ ...book, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    setMsg(`"${book.title}" added to cart!`);
    setTimeout(() => setMsg(""), 1500);
  }

  return (
    <div className="bookstore-app">
      <div className="app-header">
        <h1>🔍 Browse Books</h1>
        <div className="subtitle">Discover and add books to your cart</div>
      </div>
      <div className="main-content">
        <button className="btn btn-back" onClick={goBack}>← Back to Dashboard</button>

        {msg && (
          <div className={`alert ${msg.includes('out of stock') || msg.includes('Failed') ? 'alert-error' : 'alert-success'}`}>
            {msg}
          </div>
        )}

        <div className="form-section">
          <h3>Filter Books</h3>
          <div className="form-grid" style={{gap: "0.5rem"}}>
            <input
              placeholder="Category (e.g., Fiction, Science)"
              value={cat}
              onChange={e => setCat(e.target.value)}
            />
            <button className="btn btn-secondary" onClick={() => setCat("")}>
              All
            </button>
          </div>
        </div>

        {books.length === 0 ? (
          <div className="empty-state">
            <span className="icon">📚</span>
            <h3>No books found</h3>
            <p>Try adjusting your filter or come back later.</p>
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
                    <td>
                      <span style={{
                        color: b.stockCount > 0 ? "#10b981" : "#ef4444",
                        fontWeight: "bold"
                      }}>
                        {b.stockCount > 0 ? b.stockCount : "Out of stock"}
                      </span>
                    </td>
                    <td>
                      <button
                        className={`btn ${b.stockCount > 0 ? "btn-primary" : "btn-secondary"}`}
                        onClick={() => addToCart(b)}
                        disabled={b.stockCount <= 0}
                      >
                        {b.stockCount > 0 ? "🛒 Add to Cart" : "Unavailable"}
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

export default BrowseBooks;