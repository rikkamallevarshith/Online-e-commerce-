
import React, { useState } from "react";
import "./NonVeg.css";

const products = [
  { id: 1, name: "Chicken Curry Cut", weight: "500 g", price: 149, oldPrice: 190, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" },
  { id: 2, name: "Chicken Boneless", weight: "500 g", price: 199, oldPrice: 250, image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500" },
  { id: 3, name: "Fresh Mutton", weight: "500 g", price: 399, oldPrice: 450, image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=500" },
  { id: 4, name: "Fresh Fish", weight: "500 g", price: 159, oldPrice: 200, image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500" },
  { id: 5, name: "Fresh Prawns", weight: "250 g", price: 179, oldPrice: 220, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500" },
  { id: 6, name: "Farm Eggs", weight: "6 pieces", price: 49, oldPrice: 65, image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500" },
  { id: 7, name: "Chicken Drumsticks", weight: "500 g", price: 169, oldPrice: 210, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500" },
  { id: 8, name: "Fish Fillet", weight: "250 g", price: 189, oldPrice: 230, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" }
];

function NonVeg() {
  const [cart, setCart] = useState({});
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      const updated = { ...prev };
      if (updated[id] > 1) updated[id]--;
      else delete updated[id];
      return updated;
    });
  };

  const categories = ["All", "Chicken", "Mutton", "Fish", "Prawns", "Eggs"];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      category === "All" || product.name.toLowerCase().includes(category.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  const totalPrice = products.reduce(
    (total, product) => total + product.price * (cart[product.id] || 0), 0
  );

  return (
    <div className="zepto-page">

      {/* Header */}
      <header className="zepto-header">
        <div className="zepto-logo">
          <span>Quick</span>Basket
        </div>

        <div className="zepto-location">
          <strong>Delivery in 10 minutes ⚡</strong>
          <p>Hyderabad, Telangana ▼</p>
        </div>

        <input
          className="zepto-search"
          type="text"
          placeholder="Search for chicken, mutton, fish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="zepto-login">Login</button>

        <div className="zepto-cart">
          🛒 {totalItems} Items
        </div>
      </header>

      {/* Hero Banner */}
      <section className="zepto-banner">
        <div className="banner-content">
          <span className="banner-tag">FRESH & QUALITY</span>
          <h1>Fresh Meat & Seafood</h1>
          <p>Your favourite non-veg products delivered to your doorstep.</p>
          <button onClick={() => document.getElementById("zepto-products").scrollIntoView({ behavior: "smooth" })}>
            Shop Now →
          </button>
        </div>

        <div className="banner-emoji">🍗</div>
      </section>

      {/* Category Section */}
      <section className="zepto-category-section">
        <h2>Shop by Category</h2>

        <div className="zepto-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "category-active" : ""}
              onClick={() => setCategory(item)}
            >
              {item === "All" ? "🛍️" :
               item === "Chicken" ? "🍗" :
               item === "Mutton" ? "🥩" :
               item === "Fish" ? "🐟" :
               item === "Prawns" ? "🍤" : "🥚"}
              <span>{item}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <main className="zepto-products" id="zepto-products">

        <div className="zepto-title">
          <div>
            <h2>Fresh Non-Veg Products</h2>
            <p>Freshness delivered to your home</p>
          </div>
          <span>View All →</span>
        </div>

        <div className="zepto-grid">
          {filteredProducts.map(product => (
            <div className="zepto-card" key={product.id}>

              <div className="discount-tag">
                {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
              </div>

              <div className="zepto-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="zepto-time">⚡ 10-15 mins</div>

              <h3>{product.name}</h3>
              <p className="zepto-weight">{product.weight}</p>

              <div className="zepto-price">
                <div>
                  <strong>₹{product.price}</strong>
                  <del>₹{product.oldPrice}</del>
                </div>

                {cart[product.id] ? (
                  <div className="zepto-quantity">
                    <button onClick={() => removeFromCart(product.id)}>−</button>
                    <span>{cart[product.id]}</span>
                    <button onClick={() => addToCart(product.id)}>+</button>
                  </div>
                ) : (
                  <button className="zepto-add" onClick={() => addToCart(product.id)}>
                    ADD
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="zepto-empty">No products found!</p>
        )}

      </main>

      {/* Bottom Cart */}
      {totalItems > 0 && (
        <div className="zepto-bottom-cart">
          <div>
            <strong>{totalItems} Items in Cart</strong>
            <p>₹{totalPrice}</p>
          </div>

          <button onClick={() => alert("Your cart total is ₹" + totalPrice)}>
            View Cart →
          </button>
        </div>
      )}

    </div>
  );
}

export default NonVeg;
