
import React, { useState } from "react";
import DarkModeToggle from "./components/DarkModeToggle";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

const products = [
  { id: 1, name: "Milk", category: "Dairy" },
  { id: 2, name: "Cheese", category: "Dairy" },
  { id: 3, name: "Apple", category: "Fruits" },
  { id: 4, name: "Banana", category: "Fruits" },
  { id: 5, name: "Carrot", category: "Vegetables" },
  { id: 6, name: "Broccoli", category: "Vegetables" },
  { id: 7, name: "Bread", category: "Bakery" },
];

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");

  function handleDarkMode() {
    setIsDarkMode((previous) => !previous);
  }

  function handleAddToCart(product) {
    setCart((previousCart) => [...previousCart, product]);
  }

  function handleCategoryChange(event) {
    setCategory(event.target.value);
  }

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter(
    (product) =>
      category === "All" || product.category === category
  );

  return (
    <div className={isDarkMode ? "app dark" : "app light"}>
      <h1>Grocery Shopping App</h1>

      <DarkModeToggle
        isDarkMode={isDarkMode}
        onToggle={handleDarkMode}
      />

      <div className="category-filter">
        <label htmlFor="category">Filter by Category: </label>

        <select
          id="category"
          value={category}
          onChange={handleCategoryChange}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <ProductList
        products={filteredProducts}
        onAddToCart={handleAddToCart}
      />

      <Cart cart={cart} />
    </div>
  );
}

export default App;
