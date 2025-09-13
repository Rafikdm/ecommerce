import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddProduct from "./pages/AddProduct";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const [categoryFilter, setCategoryFilter] = useState("all");

  // recupere les produits slon le filtre
  const fetchProducts = async (category = "all") => {
    try {
      const url =
        category && category !== "all"
          ? `http://localhost:5000/products?category=${category}`
          : "http://localhost:5000/products";
      const res = await fetch(url);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Erreur API:", err);
    }
  };

  useEffect(() => {
    fetchProducts(categoryFilter);
  }, [categoryFilter]);

  const handleFilter = (category) => {
    setCategoryFilter(category);
  };

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    const updatedCart = cart
      .map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
  };

  const clearCart = () => setCart([]);
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <Router>
      <Navbar
        cartCount={cart.length}
        total={total}
        user={user}
        setUser={setUser}
        handleFilter={handleFilter}
      />

      <Routes>
        <Route
          path="/"
          element={<Products products={products} addToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={
            <div style={{ padding: "20px" }}>
              <h1>🛍️ Mon Panier</h1>
              {cart.length === 0 ? (
                <p>Ton panier est vide.</p>
              ) : (
                <ul>
                  {cart.map((item, index) => (
                    <li key={index} style={{ marginBottom: "8px" }}>
                      {item.name} - {item.price} DA x {item.quantity}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        style={{
                          marginLeft: "10px",
                          backgroundColor: "grey",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        ❌ Retirer
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  style={{
                    marginTop: "10px",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    backgroundColor: "grey",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Vider le panier
                </button>
              )}
              <h3>Total : {total} DA</h3>
            </div>
          }
        />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/add-product"
          element={<AddProduct products={products} setProducts={setProducts} />}
        />
      </Routes>
    </Router>
  );
}

export default App;

