import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import { useState } from "react";

function Header() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handle = (e) => {
    setSearch(e.target.value);
  };

  // Search button click panna Shop page-ku search keyword-oda pogum
  const handleSearch = () => {
    if (search.trim() !== "") {
      navigate(`/Shop?search=${search}`);
    } else {
      navigate("/Shop");
    }
  };

  return (
    <>
      <div className="scroll-container">
        <marquee>
          Free shipping. Easy Exchange Available. 200/- Advance Required For Confirmation
        </marquee>
      </div>

      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <img
              height="70px"
              src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
              alt="Shopping Zone"
            />
          </Link>
        </div>

        <div className="menu">
          <Link to="/">HOME</Link>
          <Link to="/Shop">SHOP</Link>
          <Link to="/Category">CATEGORY</Link>
        </div>

        <div className="icons">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={handle}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            style={{ padding: "4px 8px", borderRadius: "4px", border: "1px solid #ccc" }}
          />
          <Button
            onClick={handleSearch}
            style={{
              marginLeft: "6px",
              padding: "4px 12px",
              backgroundColor: "grey",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            🔍
          </Button>

          {/* User Icon -> My Orders / Tracking page-ku pogum */}
          <Link to="/Orders" style={{ color: "white", textDecoration: "none" }} title="My Orders">
            👤
          </Link>

          {/* Heart Icon -> Wishlist page-ku pogum */}
          <Link to="/Wishlist" style={{ color: "white", textDecoration: "none" }} title="Wishlist">
            ❤️
          </Link>

          {/* Admin Add Product */}
          <Link
            style={{ color: "white", textDecoration: "none", fontSize: "17px", fontWeight: 900 }}
            to="/AddProduct"
            title="Add Product"
          >
            🔻
          </Link>

          {/* Bag Icon -> Cart page-ku pogum */}
          <Link to="/Cart" style={{ color: "white", textDecoration: "none" }} title="My Bag">
            🛍️
          </Link>
        </div>
      </div>
    </>
  );
}

export default Header;




/*import "./Header.css";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";
import { useState } from "react";
function Header() {
  const [search, setSearch] = useState("");
  const handle = (e) => {
    setSearch(e.target.value);
  };
  const handleSearch = () => {
    console.log("Searching for:", search);
  }; return (
    <>
      <div className="scroll-container">
        <marquee>
          Free shipping. Easy Exchange Available. 200/- Advance Required For Confirmation
        </marquee>
      </div>
      <div className="header-container">
        <div className="logo">
          <img
            height="70px"
            src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
            alt="Shopping Zone"
          />
        </div>
        <div className="menu">
          <Link to="/">HOME</Link>
          <Link to="/shop">SHOP</Link>
          <Link to="/category">CATEGORY</Link>
        </div>
        <div className="icons">
          <input
            type="text"placeholder="Search products..."  value={search}onChange={handle} style={{ padding: "4px 8px", borderRadius: "4px", border: "1px solid #ccc" }}
          />
          <Button onClick={handleSearch}
            style={{marginLeft: "6px",padding: "4px 12px",backgroundColor: "grey", color: "white",border: "none", borderRadius: "6px",cursor: "pointer",
            }} >
            🔍
          </Button>
          <span>👤</span>
          <span>❤️</span>
         
          <Link style={{ color: "white", textDecoration: "none", fontSize: "17px", fontWeight: 900,  }}  to="/AddProduct"
          >🔻
          </Link>
    
       <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
     🛍️
   </Link>

        </div>
      </div>
    </>
  );
}

export default Header;*/









/*import './Header.css'
import { Link } from "react-router-dom"
//import {FiSearch,FiUser,FiHeart,FiShoppingBag} from'react-icons/fi'
function Header () {
    return (
        <>
        <div classname="scroll-container">
        <marquee>Free shipping. Easy Exchange Available.  200/- Advance Required For Confirmation</marquee>
        </div>
        <div className="header-container">
            <div className="logo">
                <img height="80px" src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"/>
            </div>
            <div className="menu">
            <Link to ="/">HOME</Link>
            <Link to ="/">SHOP</Link>
            <Link to ="/">CATEGORY</Link>
            </div>
        </div>
        <div className="icons">
            <span>Search</span>
            <span>user</span>
            <span>Heart</span>
            <span>bag</span>
        </div>
        </>
    )
}
export default Header*/