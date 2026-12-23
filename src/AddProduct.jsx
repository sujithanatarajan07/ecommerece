/*import React, { useState } from "react";
import axios from "axios";

function AddProduct() {

  const [product, setProduct] = useState({
    Name: "",
    Category: "",
    Price: "",
    DiscountedPrice: "",
    OfferPercentage: "",
    Ratings: 0,
    RatingsUsers: 0,
    Image: "",
    Description: "",
    Stock: ""
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/addProduct",
        product
      );

      if (res.data.success) {
        alert("Product Added Successfully!");

        setProduct({
          Name: "",
          Category: "",
          Price: "",
          DiscountedPrice: "",
          OfferPercentage: "",
          Ratings: 0,
          RatingsUsers: 0,
          Image: "",
          Description: "",
          Stock: ""
        });
      }
    } catch (error) {
      alert("Product Not Added");
      console.log(error);
    }
  };

  return (
    <div className="add-product">
      <h2>Add New Product</h2>

      <form onSubmit={handleSubmit}>

        <input name="Name" placeholder="Product Name"
          value={product.Name} onChange={handleChange} required />

        <input name="Category" placeholder="Category"
          value={product.Category} onChange={handleChange} required />

        <input name="Price" placeholder="Original Price"
          value={product.Price} onChange={handleChange} required />

        <input name="DiscountedPrice" placeholder="Discount Price"
          value={product.DiscountedPrice} onChange={handleChange} />

        <input name="OfferPercentage" placeholder="Offer Percentage"
          value={product.OfferPercentage} onChange={handleChange} />

        <input name="Image" placeholder="Image URL"
          value={product.Image} onChange={handleChange} required />

        <textarea name="Description" placeholder="Product Description"
          value={product.Description} onChange={handleChange} />

        <input name="Stock" placeholder="Available Stock"
          value={product.Stock} onChange={handleChange} />

        <button type="submit">Add Product</button>

      </form>
    </div>
  );
}

export default AddProduct;*/
import TextField from'@mui/material/TextField'
import Button from "@mui/material/Button"
import axios from 'axios'
import {useState} from 'react'
import './AddProduct.css';
import {useNavigate} from "react-router-dom"
function AddProduct () {
    const[Product,setProduct]=useState({
            Name:sessionStorage.getItem("Name") || "",
            Category:sessionStorage.getItem("Category") || "",
            Price: sessionStorage.getItem("Price") || "",
            DiscountedPrice: sessionStorage.getItem("DiscountedPrice") || "",
            OfferPercentage:sessionStorage.getItem("OfferPercentage") || "",
            Ratings:sessionStorage.getItem("Ratings") || "",
            RatingsUsers:sessionStorage.getItem("RatingsUsers") || "",
            Image:sessionStorage.getItem("Image") || "" ,
            Description:sessionStorage.getItem("Description") || "",
            Stock:sessionStorage.getItem("Stock") || ""
        })
        const navigate=useNavigate();
    const handle=(e)=> {
        setProduct({...Product,[e.target.name]:e.target.value})
        sessionStorage.setItem(e.target.name, e.target.value)
        console.log(Product)
    }
      const handleSubmit = () => {
    axios.post("http://localhost:5000/addProduct", Product)
      .then((res) => {
        console.log(res.data);
        alert("Product Added!");
        sessionStorage.clear();
        navigate("/");
      });
  };

   /* const handleSubmit=()=>{http://localhost:5000/addProduct
        axios.post('',Product)
    }*/
   return (
        <div>
        <div className="textField" >
            <TextField onChange={handle} name="Name" value={Product.Name} label="Product Name"/> <br/>
            <TextField onChange={handle} name="Category" value={Product.Category} label="Category"/> <br/>
            <TextField onChange={handle} name="Price" value={Product.Price} label="Price"/><br/>
            <TextField onChange={handle} name="DiscountedPrice" value={Product.DiscountedPrice} label="DiscountedPrice"/><br/>
            <TextField onChange={handle} name="OfferPercentage" value={Product.OfferPercentage} label="OfferPercentage"/><br/>
        </div>
        <div className="textField">
            <TextField onChange={handle} name="Ratings" value={Product.Ratings} label="Ratings"/>
            <TextField onChange={handle} name="RatingsUsers" value={Product.RatingsUsers} label="RatingsUsers"/>
            <TextField onChange={handle} name="Image" value={Product.Image} label="Image"/>
            <TextField onChange={handle} name="Description" value={Product.Description} label="Description"/>
            <TextField onChange={handle} name="Stock" value={Product.Stock} label="Stock"/>
        </div>
        <div className="buttonField">
            <Button onClick={handleSubmit}>Submit</Button>
        </div>
        </div>
    )
}
export default AddProduct



/*import { useState } from "react";
import axios from "axios";

function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/addProduct", product);
      alert("Product Added Successfully!");
      setProduct({ name: "", price: "", category: "", image: "" });
    } catch (err) {
      console.error("Error adding product:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
      <h2>Add New Product</h2>
      <input name="name" placeholder="Product Name" value={product.name} onChange={handleChange} required />
      <input name="price" placeholder="Price" value={product.price} onChange={handleChange} required />
      <select name="category" value={product.category} onChange={handleChange} required>
        <option value="">Select Category</option>
        <option value="Men">Men</option>
        <option value="Women">Women</option>
        <option value="Electronics">Electronics</option>
      </select>
      <input name="image" placeholder="Image URL" value={product.image} onChange={handleChange} />
      <button type="submit">Add Product</button>
    </form>
  );
}

export default AddProduct;


/*import TextField from'@mui/material/TextField'
import Button from "@mui/material/Button"
import axios from 'axios'
import {useState} from 'react'
import './AddProduct.css';
function AddProduct () {
    const[Product,setProduct]=useState(
        {
            Name:sessionStorage.getItem("Name") || "",
            Category:sessionStorage.getItem("Category") || "",
            Price: sessionStorage.getItem("Price") || "",
            DiscountedPrice: sessionStorage.getItem("DiscountedPrice") || "",
            OfferPercentage:sessionStorage.getItem("OfferPercentage") || "",
            Ratings:sessionStorage.getItem("Ratings") || "",
            RatingsUsers:sessionStorage.getItem("RatingsUsers") || "",
            Image:sessionStorage.getItem("Image") || "" ,
            Description:sessionStorage.getItem("Description") || "",
            Stock:sessionStorage.getItem("Stock") || ""
        }
    )
    const handle=(e)=> {
        setProduct({...Product,[e.target.name]:e.target.value})
        sessionStorage.setItem(e.target.name, e.target.value)
        console.log(Product)
    }
      const handleSubmit = () => {
    axios.post("http://localhost:5000/addProduct", Product)
      .then((res) => {
        console.log(res.data);
        alert("Product Added!");
        sessionStorage.clear();
        navigate("/");
      });
  };

   /* const handleSubmit=()=>{http://localhost:5000/addProduct
        axios.post('',Product)
    }
    return (
        <div>
        <div className="textField">
            <TextField onChange={handle} name="Name" value={Product.Name} label="Product Name"/>
            <TextField onChange={handle} name="Category" value={Product.Category} label="Category"/>
            <TextField onChange={handle} name="Price" value={Product.Price} label="Price"/>
            <TextField onChange={handle} name="DiscountedPrice" value={Product.DiscountedPrice} label="DiscountedPrice"/>
            <TextField onChange={handle} name="OfferPercentage" value={Product.OfferPercentage} label="OfferPercentage"/>
        </div>
        <div className="textField">
            <TextField onChange={handle} name="Ratings" value={Product.Ratings} label="Ratings"/>
            <TextField onChange={handle} name="RatingsUsers" value={Product.RatingsUsers} label="RatingsUsers"/>
            <TextField onChange={handle} name="Image" value={Product.Image} label="Image"/>
            <TextField onChange={handle} name="Description" value={Product.Description} label="Description"/>
            <TextField onChange={handle} name="Stock" value={Product.Stock} label="Stock"/>
        </div>
        <div className="buttonField">
            <Button onClick={handleSubmit}>Submit</Button>
        </div>
        </div>
    )
}
export default AddProduct
*/