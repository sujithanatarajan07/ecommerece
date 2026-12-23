import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Shop.css";

function Cart() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart") || "[]")
  );
  const navigate = useNavigate();

  // Customer Details State
  const [customer, setCustomer] = useState({
    userName: "",
    phone: "",
    altPhone: "",
    address: "",
    place: "",
    pincode: "",
    landmark: "",
  });

  const handleInput = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const removeProduct = (id) => {
    const updated = cart.filter((item) => item._id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.DiscountedPrice || item.Price || 0) * item.quantity,
    0
  );

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const orderData = {
      ...customer,
      items: cart,
      totalAmount: total,
    };

    axios
      .post("http://localhost:5000/orders", orderData)
      .then((res) => {
        alert("Order Placed Successfully! Order ID: " + res.data.orderID);
        localStorage.removeItem("cart");
        setCart([]);
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
        alert("Order place aagala! Backend server run aagudha nu check pannunga.");
      });
  };

  return (
    <div className="cart-page">
      <h1>MY BAG</h1>

      {cart.length === 0 ? (
        <h2>Your Bag is Empty 🛒</h2>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item._id}>
              <img src={item.Image} alt={item.Name} />
              <div>
                <h3>{item.Name}</h3>
                <p>₹{item.DiscountedPrice || item.Price}</p>
                <p>Quantity: {item.quantity}</p>
                <button onClick={() => removeProduct(item._id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2>Total: ₹{total}</h2>

          {/* Customer Delivery Details Form */}
          <form
            onSubmit={handlePlaceOrder}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              maxWidth: "420px",
              margin: "20px auto",
              padding: "20px",
              background: "#fff",
              borderRadius: "8px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Delivery Details</h3>

            <input
              type="text"
              name="userName"
              placeholder="Full Name *"
              value={customer.userName}
              onChange={handleInput}
              style={{ padding: "10px" }}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number *"
              value={customer.phone}
              onChange={handleInput}
              style={{ padding: "10px" }}
              required
            />

            <input
              type="tel"
              name="altPhone"
              placeholder="Alternative Phone Number"
              value={customer.altPhone}
              onChange={handleInput}
              style={{ padding: "10px" }}
            />

            <textarea
              name="address"
              placeholder="Door No, Street Address *"
              value={customer.address}
              onChange={handleInput}
              rows="3"
              style={{ padding: "10px" }}
              required
            />

            <input
              type="text"
              name="place"
              placeholder="City / Town / Village *"
              value={customer.place}
              onChange={handleInput}
              style={{ padding: "10px" }}
              required
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode *"
              value={customer.pincode}
              onChange={handleInput}
              style={{ padding: "10px" }}
              required
            />

            <input
              type="text"
              name="landmark"
              placeholder="Landmark (Optional)"
              value={customer.landmark}
              onChange={handleInput}
              style={{ padding: "10px" }}
            />

            <button type="submit" className="buy-button">
              Place Order
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default Cart;


/*import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Shop.css";

function Cart() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart") || "[]")
  );
  const navigate = useNavigate();

  const removeProduct = (id) => {
    const updated = cart.filter((item) => item._id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.DiscountedPrice || item.Price || 0) * item.quantity,
    0
  );

  // Pudhusa add panna vendiya Place Order function
  const handlePlaceOrder = () => {
    const orderData = {
      items: cart,
      totalAmount: total,
    };

    axios
      .post("http://localhost:5000/orders", orderData)
      .then((res) => {
        alert("Order Placed Successfully! Order ID: " + res.data.orderID);
        localStorage.removeItem("cart"); // Bag-ah empty pannum
        setCart([]); // State-ah clear pannum
        navigate("/"); // Home page-ku pogum
      })
      .catch((err) => {
        console.log(err);
        alert("Order place aagala! Backend server run aagudha nu check pannunga.");
      });
  };

  return (
    <div className="cart-page">
      <h1>MY BAG</h1>

      {cart.length === 0 ? (
        <h2>Your Bag is Empty 🛒</h2>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item._id}>
              <img src={item.Image} alt={item.Name} />

              <div>
                <h3>{item.Name}</h3>
                <p>₹{item.DiscountedPrice || item.Price}</p>
                <p>Quantity: {item.quantity}</p>

                <button onClick={() => removeProduct(item._id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2>Total: ₹{total}</h2>

          
          <button className="buy-button" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;





/*import  { useState } from "react";
import "./Shop.css";

function Cart() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart") || "[]")
  );

  const removeProduct = (id) => {
    const updated = cart.filter(item => item._id !== id);

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.DiscountedPrice || item.Price || 0) *
      item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h1>MY BAG</h1>

      {cart.length === 0 ? (
        <h2>Your Bag is Empty 🛒</h2>
      ) : (
        <>
          {cart.map(item => (
            <div className="cart-item" key={item._id}>

              <img src={item.Image} alt={item.Name} />

              <div>
                <h3>{item.Name}</h3>

                <p>
                  ₹{item.DiscountedPrice || item.Price}
                </p>

                <p>Quantity: {item.quantity}</p>

                <button
                  onClick={() => removeProduct(item._id)}
                >
                  Remove
                </button>
              </div>

            </div>
          ))}

          <h2>Total: ₹{total}</h2>

          <button className="buy-button">
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;*/