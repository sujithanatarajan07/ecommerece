import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Home.css';
import{useNavigate} from "react-router-dom"
function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/addProducts')
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
const navigate=useNavigate();
  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/deleteProduct/${id}`)
      .then(() => {
        setProducts(products.filter((item) => item._id !== id));
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="home-container">
      <h2 className="trending-title">Trending Category</h2>
      <div className="category-grid">
        {products.map((item, index) => (
          <div className="category-card" key={item._id || index}>
            <div className="image-box">
              <img src={item.Image} alt={item.Category || item.Name} />
            </div>
            <p className="category-name">{item.Category || item.Name}</p>
            <button
              onClick={() => handleDelete(item._id)}
              style={{ marginTop: "6px",padding: "4px 12px", backgroundColor: "#ff4d4d", color: "white", border: "none",
                borderRadius: "6px", cursor: "pointer"}} >
          🗑️</button> </div>
        ))}
      </div>
      
    </div>
  );
}

export default Home;




/*import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Home.css';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/addProducts')
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="home-container">
      <h2 className="trending-title">Trending Category</h2>
      <div className="category-grid">
        {products.map((item, index) => (
          <div className="category-card" key={item._id || index}>
            <div className="image-box">
              <img src={item.Image} alt={item.Category || item.Name} />
            </div>
            <p className="category-name">{item.Category || item.Name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
*/