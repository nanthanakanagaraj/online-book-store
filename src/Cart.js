import React, { useState } from "react";
import axios from "axios";

function Cart({ user, goBack }) {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);
  const [msg, setMsg] = useState("");

  // Place order - send to backend
  function placeOrder() {
    axios.post("http://localhost:8080/orders", {
      user: { id: user.id },
      orderItems: cart.map(item => ({
        book: { id: item.id },
        quantity: item.quantity
      }))
    })
    .then(() => {
      setMsg("✅ Order placed!");
      setCart([]);
      localStorage.removeItem("cart");
    })
    .catch(() => setMsg("❌ Order failed!"));
  }

  function clearCart() {
    setCart([]);
    localStorage.removeItem("cart");
    setMsg("Cart cleared.");
  }

  // Calculate total price
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="bookstore-app">
      <div className="app-header">
        <h1>🛒 My Cart</h1>
        <div className="subtitle">Review your selected books</div>
      </div>
      <div className="main-content">
        <button className="btn btn-back" onClick={goBack}>← Back to Browse</button>

        {msg && (
          <div className={`alert ${msg.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>
            {msg}
          </div>
        )}

        {cart.length === 0 ? (
          <div className="empty-state">
            <span className="icon">🛒</span>
            <h3>Your cart is empty</h3>
            <p>Add some books to place an order.</p>
          </div>
        ) : (
          <>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item, i) => (
                    <tr key={item.id || i}>
                      <td><strong>{item.tittle}</strong></td>
                      <td>₹{item.price}</td>
                      <td>{item.quantity}</td>
                      <td>₹{item.price * item.quantity}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} style={{textAlign: "right", fontWeight: "bold"}}>Total:</td>
                    <td style={{fontWeight: "bold"}}>₹{totalPrice}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <div style={{marginTop: "18px"}}>
              <button className="btn btn-primary" onClick={placeOrder}>
                ✅ Place Order
              </button>
              <button className="btn btn-secondary" style={{marginLeft: 12}} onClick={clearCart}>
                🗑️ Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
export default Cart;