
import React, { useState } from "react";
import "./App.css";

function App() {
  // Dark mode state
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Shopping cart state
  const [cart, setCart] = useState([]);

  // Category filter state
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Product list
const products = [
  { id: 1, name: "Apple", category: "Fruits", price: 4 },
  { id: 2, name: "Milk", category: "Dairy", price: 3 },
  { id: 3, name: "Bread", category: "Bakery", price: 2 },
  { id: 4, name: "Cheese", category: "Dairy", price: 5 },
  { id: 5, name: "Bananas", category: "Fruits", price: 2 }
];
  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Add product to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Filter products by category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <div className={isDarkMode ? "app dark" : "app light"}>

      <h1>Grocery Shopping App</h1>

      {/* Dark Mode Toggle */}
      <button onClick={toggleDarkMode}>
        {isDarkMode ? "Toggle Light Mode" : "Toggle Dark Mode"}
      </button>

      {/* Category Filter */}
      <h2>Products</h2>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Dairy">Dairy</option>
        <option value="Bakery">Bakery</option>
        <option value="Fruits">Fruits</option>
      </select>

      {/* Product List */}
      <div className="products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} className="product">
              <h3>{product.name}</h3>

              <p>${product.price}</p>

              <button
                data-testid={`product-${product.id}`}
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p>No products available</p>
        )}
      </div>

      {/* Shopping Cart */}
      <h2>Shopping Cart</h2>

      <p>Cart Total: {cart.length}</p>

      <div className="cart-items">
        {cart.map((item, index) => (
          <p key={index}>
            {item.name} is in your cart.
          </p>
        ))}
      </div>

    </div>
  );
}

export default App;
