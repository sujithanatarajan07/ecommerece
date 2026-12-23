import Header from "./Header.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import Shop from "./Shop.jsx";
import Category from "./Category.jsx";
import AddProduct from "./AddProduct.jsx";
import Footer from "./Footer.jsx";
import Cart from "./Cart.jsx";
import Wishlist from "./Wishlist.jsx";
import Order from "./Order.jsx";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Shop" element={<Shop />} />
        <Route path="/Category" element={<Category />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/AddProduct" element={<AddProduct />} />
        <Route path="/Wishlist" element={<Wishlist />} />
        <Route path="/Order" element={<Order />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;



/*import Header from "./Header.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import Shop from "./Shop.jsx";
import Category from "./Category.jsx";
import AddProduct from "./AddProduct.jsx";
import Footer from "./Footer.jsx"
import Cart from "./Cart.jsx"
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Shop" element={<Shop />} />
        <Route path="/Category" element={<Category />} />
         <Route path="/Cart" element={<Cart />} />
        <Route path="/AddProduct" element={<AddProduct />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}
export default App;
*/

