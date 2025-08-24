import React, { useEffect, useState } from "react";
import axios from "axios";

function Orders({ user, goBack }) {
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:8080/orders/user/${user.id}`)
      .then(res => {
        // Ensure result is always an array
        const data = Array.isArray(res.data) ? res.data : [];
        setOrders(data);
      })
      .catch(() => {
        setOrders([]);
        setMsg("Could not load orders.");
      });
  }, [user.id]);

  return (
    <div className="bookstore-app">
      <div className="app-header">
        <h1>📋 My Orders</h1>
        <div className="subtitle">Order History</div>
      </div>
      <div className="main-content">
        <button className="btn btn-back" onClick={goBack}>← Back to Dashboard</button>

        {msg && <div className="alert alert-error">{msg}</div>}

        {orders.length === 0 ? (
          <div className="empty-state">
            <span className="icon">📋</span>
            <h3>No orders yet</h3>
            <p>Place your first order and it will appear here.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Total Price</th>
                  <th>Items</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.orderDate?.slice(0, 10)}</td>
                    <td>₹{order.totalPrice}</td>
                    <td>
                      <ul style={{ paddingLeft: "1.2em", margin: 0 }}>
                        {order.orderItems && order.orderItems.map(item => (
                          <li key={item.id}>
                            {item.book?.tittle} × {item.quantity}
                          </li>
                        ))}
                      </ul>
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

export default Orders;