import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import "./Shop.css";
function Shop() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const category = searchParams.get("category") || "";
  const search = searchParams.get("search") || "";
  useEffect(() => {
    fetch("http://localhost:5000/addProducts")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  const filteredProducts = products.filter(product =>
    product.Category?.toLowerCase().includes(category.toLowerCase()) &&
    (
      product.Name?.toLowerCase().includes(search.toLowerCase()) ||
      product.Category?.toLowerCase().includes(search.toLowerCase())
    )
  );

  const addToBag = (product) => {
    const oldCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existing = oldCart.find(
      item => item._id === product._id
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      oldCart.push({
        ...product,
        quantity: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(oldCart));

    alert("Product added to Bag!");
  };
  
const addToWishlist = (product) => {
  const oldWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
  const exists = oldWishlist.find((item) => item._id === product._id);

  if (!exists) {
    oldWishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(oldWishlist));
    alert("Added to Wishlist ❤️");
  } else {
    alert("Already in Wishlist!");
  }
};


  return (
    <div className="shop-page">

      <aside className="shop-filter">
        <h2>FILTER</h2>

        <h3>CATEGORIES</h3>

        <label className="category-option">
          <input
            type="checkbox"
            checked={!category}
            onChange={() => navigate("/shop")}
          />
          All Products
        </label>

        {[...new Set(products.map(p => p.Category))].map(
          (cat, index) => (
            <label className="category-option" key={index}>
              <input
                type="checkbox"
                checked={category === cat}
                onChange={() =>
                  navigate(
                    `/shop?category=${encodeURIComponent(cat)}`
                  )
                }
              />
              {cat}
            </label>
          )
        )}
      </aside>

      <main className="shop-products">

        <div className="shop-top">
          <h3>
            {category || "All Products"}
          </h3>

          <span>{filteredProducts.length} Products</span>

          <select>
            <option>Featured</option>
            <option>Price Low to High</option>
            <option>Price High to Low</option>
          </select>
        </div>

        <div className="product-grid">

          {filteredProducts.map(product => (
            <div className="shop-card" key={product._id}>

              <div className="shop-image">
                <img
                  src={product.Image}
                  alt={product.Name}
                />

                <button className="wishlist">
                  ♡
                </button>
              </div>

              <h3>{product.Name}</h3>

              <div className="shop-price">
                <strong>
                  ₹{product.DiscountedPrice || product.Price}
                </strong>

                {product.DiscountedPrice && (
                  <del>₹{product.Price}</del>
                )}
              </div>

              <p className="offer-text">
                {product.OfferPercentage}
              </p>

              <button
                className="buy-button"
                onClick={() => addToBag(product)}
              >
                🛒 Buy Now
              </button>

            </div>
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <h2 className="no-products">
            No Products Found
          </h2>
        )}

      </main>
    </div>
  );
}

export default Shop;


/*import { useState, useEffect } from "react";
import axios from "axios";

function Shop() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(
    localStorage.getItem("selectedCategory") || ""
  );

  useEffect(() => {
    axios.get("http://localhost:5000/products").then((res) => {
      setProducts(res.data);
    });
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((item) => item.Category === selectedCategory)
    : products;

  const showAll = () => {
    localStorage.removeItem("selectedCategory");
    setSelectedCategory("");
  };

  return (
    <div style={{ padding: "24px" }}>
      <h2>{selectedCategory || "All Products"}</h2>

      <button
        onClick={showAll}
        style={{ marginBottom: "20px", padding: "8px 16px", background: "black", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
      >
        Show All Products
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
        {filteredProducts.map((item) => (
          <div key={item._id} style={{ border: "1px solid #ddd", borderRadius: "12px", padding: "12px" }}>
            <img
              src={item.Image}
              alt={item.Name}
              style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "8px" }}
            />
            <h4 style={{ margin: "10px 0 4px" }}>{item.Name}</h4>
            <p style={{ color: "gray", fontSize: "14px" }}>{item.Category}</p>
            <p style={{ fontWeight: "bold", margin: "6px 0" }}>
              ₹{item.DiscountedPrice || item.Price}
            </p>
            <button style={{ width: "100%", background: "black", color: "white", padding: "8px", border: "none", borderRadius: "6px", cursor: "pointer" }}>
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;
*/