import { useState } from "react";
import "./Shop.css";

function Wishlist() {
  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist") || "[]")
  );

  const removeWishlist = (id) => {
    const updated = wishlist.filter((item) => item._id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const moveToBag = (product) => {
    const oldCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = oldCart.find((item) => item._id === product._id);

    if (existing) {
      existing.quantity += 1;
    } else {
      oldCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(oldCart));
    removeWishlist(product._id);
    alert("Moved to Bag! 🛍️");
  };

  return (
    <div className="cart-page">
      <h1>MY WISHLIST ❤️</h1>

      {wishlist.length === 0 ? (
        <h2>Your Wishlist is Empty!</h2>
      ) : (
        wishlist.map((item) => (
          <div className="cart-item" key={item._id}>
            <img src={item.Image} alt={item.Name} />
            <div>
              <h3>{item.Name}</h3>
              <p>₹{item.DiscountedPrice || item.Price}</p>
              <button onClick={() => moveToBag(item)}>Move to Bag</button>
              <button
                onClick={() => removeWishlist(item._id)}
                style={{ marginLeft: "10px" }}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;
