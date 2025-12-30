import { useState } from "react";
import products from "./data/products";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  return (
    <div>
      <Navbar cartCount={cartItems.length} />

      <div className="app">
        <ProductList products={products} addToCart={addToCart} />
        <Cart cartItems={cartItems} removeItem={removeItem} />
      </div>
    </div>
  );
}

export default App;
