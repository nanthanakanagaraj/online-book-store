import React, { useState } from "react";
import BookManagement from "./BookManagement";
import UserManagement from "./UserManagement";
import BrowseBooks from "./BrowseBooks";
import Cart from "./Cart";
import Orders from "./Orders";

function Dashboard({ user, onLogout }) {
  const [page, setPage] = useState("");

  if (user.role === "ADMIN" && page === "books") return <BookManagement goBack={() => setPage("")} />;
  if (user.role === "ADMIN" && page === "users") return <UserManagement goBack={() => setPage("")} />;
  if (user.role === "CUSTOMER" && page === "browse") return <BrowseBooks goBack={() => setPage("")} />;
  if (user.role === "CUSTOMER" && page === "cart") return <Cart user={user} goBack={() => setPage("")} />;
  if (user.role === "CUSTOMER" && page === "orders") return <Orders user={user} goBack={() => setPage("")} />;

  return (
    <div>
      <div className="welcome-hero">
        <h2>Welcome, {user.name || user.email}! 👋</h2>
        <div className="user-info">Ready to manage your bookstore?</div>
        <div className="role-badge">
          {user.role === "ADMIN" ? "🛡️ Administrator" : "👤 Customer"}
        </div>
        <button className="logout-btn" onClick={onLogout}>
          🚪 Logout
        </button>
      </div>

      <div className="features-grid">
        {user.role === "ADMIN" ? (
          <>
            <div className="feature-card" onClick={() => setPage("books")}>
              <span className="icon">📚</span>
              <h3 className="title">Book Management</h3>
              <p className="description">
                Add, edit, and manage your book inventory with full CRUD operations
              </p>
            </div>
            <div className="feature-card" onClick={() => setPage("users")}>
              <span className="icon">👥</span>
              <h3 className="title">User Management</h3>
              <p className="description">
                View and manage customer accounts and user permissions
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="feature-card" onClick={() => setPage("browse")}>
              <span className="icon">🔍</span>
              <h3 className="title">Browse Books</h3>
              <p className="description">
                Discover books from our collection and add them to cart
              </p>
            </div>
            <div className="feature-card" onClick={() => setPage("cart")}>
              <span className="icon">🛒</span>
              <h3 className="title">My Cart</h3>
              <p className="description">
                Review selected items and proceed to checkout
              </p>
            </div>
            <div className="feature-card" onClick={() => setPage("orders")}>
              <span className="icon">📋</span>
              <h3 className="title">My Orders</h3>
              <p className="description">
                Track your order history and past purchases
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;