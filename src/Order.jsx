import { useEffect, useState } from "react";
import axios from "axios";
import "./Shop.css";

function Order() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="cart-page">
      <h1>MY ORDERS 📦</h1>

      {orders.length === 0 ? (
        <h2>No Orders Found!</h2>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
              background: "#fff",
            }}
          >
            <h3>Order ID: {order.orderID}</h3>
            <p><strong>Status:</strong> {order.orderPosition}</p>
            <p><strong>Name:</strong> {order.userName} ({order.phone})</p>
            <p><strong>Address:</strong> {order.address}, {order.place} - {order.pincode}</p>
            <p><strong>Total Paid:</strong> ₹{order.totalAmount}</p>

            <div>
              <strong>Items:</strong>
              {order.items.map((item, idx) => (
                <p key={idx} style={{ marginLeft: "10px" }}>
                  • {item.Name} (Qty: {item.quantity}) - ₹{item.DiscountedPrice || item.Price}
                </p>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Order;
