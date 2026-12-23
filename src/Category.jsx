import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Shop.css";

function Category() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/addProducts")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  const categories = [
    ...new Map(
      products.map(product => [
        product.Category,
        product
      ])
    ).values()
  ];

  return (
    <div className="category-page">
      <h1>Trending Category</h1>

      <div className="category-grid">
        {categories.map((product, index) => (
          <div
            className="category-card"
            key={index}
            onClick={() =>
              navigate(
                `/shop?category=${encodeURIComponent(product.Category)}`
              )
            }
          >
            <img
              src={product.Image}
              alt={product.Category}
            />

            <h3>{product.Category}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;

/*import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Category() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/products").then((res) => {
      setProducts(res.data);
    });
  }, []);

  const handleDelete = (e, id) => {
    e.stopPropagation();
    axios.delete(`http://localhost:5000/products/${id}`).then(() => {
      setProducts(products.filter((item) => item._id !== id));
    });
  };

  const handleCategoryClick = (categoryName) => {
    localStorage.setItem("selectedCategory", categoryName);
    navigate("/shop");
  };

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h2>Trending Category</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginTop: "20px" }}>
        {products.map((item) => (
          <div
            key={item._id}
            onClick={() => handleCategoryClick(item.Category)}
            style={{ cursor: "pointer", border: "1px solid #ddd", borderRadius: "12px", padding: "12px" }}
          >
            <img
              src={item.Image}
              alt={item.Category}
              style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "8px" }}
            />
            <p style={{ fontWeight: "bold", margin: "10px 0" }}>{item.Category}</p>
            <button
              onClick={(e) => handleDelete(e, item._id)}
              style={{ background: "#ff5c5c", color: "white", border: "none", padding: "5px 12px", borderRadius: "5px", cursor: "pointer" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;


/*import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Category() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/products")
      .then((res) => setItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = async (e, id) => {
    e.stopPropagation(); // Card click aaguradha thadukkum
    try {
      await axios.delete(`http://localhost:5000/products/${id}`);
      setItems(items.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h2 style={{ marginBottom: "24px", fontSize: "26px" }}>Trending Category</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "24px",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {items.map((item) => (
          <div
            key={item._id}
            onClick={() => navigate(`/shop?c=${encodeURIComponent(item.category)}`)}
            style={{ cursor: "pointer", textAlign: "center" }}
          >
            <img
              src={item.image}
              alt={item.category}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "14px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            />
            <p style={{ margin: "10px 0 6px", fontWeight: "600" }}>{item.category}</p>
            <button
              onClick={(e) => handleDelete(e, item._id)}
              style={{
                backgroundColor: "#ff5c5c",
                color: "white",
                border: "none",
                padding: "4px 12px",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;





/*import { useState, useEffect } from "react";
import axios from "axios";

function Category() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    axios
      .get("http://localhost:5000/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <h2>Shop by Category</h2>
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        {["All", "Dress", "Bag","Ascessories", "Electronics"].map((cat) => (
          <button key={cat} onClick={() => setSelectedCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>

      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {filteredProducts.map((item) => (
          <div key={item._id} style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "8px" }}>
            <img src={item.image} alt={item.name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
            <h3>{item.name}</h3>
            <p>Category: {item.category}</p>
            <p>Price: ₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;

*/