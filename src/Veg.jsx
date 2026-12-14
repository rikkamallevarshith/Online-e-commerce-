import React, { useState } from "react";
import "./Veg.css";
const products = [
  {
    id: 1,
    name: "Fresh Tomato",
    weight: "500 g",
    price: 25,
    time: "8 MINS",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300"
  },
  {
    id: 2,
    name: "Fresh Potato",
    weight: "1 kg",
    price: 35,
    time: "8 MINS",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300"
  },
  {
    id: 3,
    name: "Onion",
    weight: "1 kg",
    price: 40,
    time: "8 MINS",
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=300"
  },
  {
    id: 4,
    name: "Fresh Carrot",
    weight: "500 g",
    price: 30,
    time: "8 MINS",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300"
  },
  {
    id: 5,
    name: "Green Capsicum",
    weight: "500 g",
    price: 45,
    time: "8 MINS",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300"
  },
  {
    id: 6,
    name: "Broccoli",
    weight: "1 piece",
    price: 55,
    time: "8 MINS",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300"
  },
  {
    id: 7,
    name: "Cucumber",
    weight: "500 g",
    price: 25,
    time: "8 MINS",
    image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=300"
  },
  {
    id: 8,
    name: "Green Chilli",
    weight: "250 g",
    price: 20,
    time: "8 MINS",
    image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=300"
  }
];

function Veg() {
  const [cart, setCart] = useState({});
  const [search, setSearch] = useState("");

  const addItem = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const removeItem = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0)
    }));
  };

  const totalItems = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity, 0
  );

  const totalPrice = products.reduce(
    (sum, item) => sum + item.price * (cart[item.id] || 0), 0
  );

  const filteredProducts = products.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="blinkit-page">

      {/* NAVBAR */}

      <header className="blinkit-navbar">

        <h1 className="blinkit-logo">
          blink<span>it</span>
        </h1>

        <div className="delivery-location">
          <h3>Delivery in 10 minutes</h3>
          <p>Hyderabad, Telangana ▼</p>
        </div>

        <input
          className="blinkit-search"
          type="text"
          placeholder="Search for vegetables..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="login-btn">Login</button>

        <div className="navbar-cart">
          🛒 My Cart ({totalItems})
        </div>

      </header>

      {/* CATEGORY NAVIGATION */}

      <div className="category-navbar">
        <span>All</span>
        <span>Vegetables</span>
        <span>Fruits</span>
        <span>Dairy</span>
        <span>Snacks</span>
        <span>Cold Drinks</span>
      </div>

      {/* BANNER */}

      <section className="blinkit-banner">
        <div>
          <h1>Fresh Vegetables</h1>
          <h2>Farm Fresh, Everyday Fresh!</h2>
          <p>Get fresh vegetables delivered to your doorstep.</p>
          <button>Shop Now</button>
        </div>
      </section>

      {/* PRODUCTS */}

      <section className="product-section">

        <div className="section-heading">
          <h2>Vegetables & Herbs</h2>
          <p>Fresh vegetables at the best prices</p>
        </div>

        <div className="blinkit-product-grid">

          {filteredProducts.map(item => (

            <div className="blinkit-product-card" key={item.id}>

              <div className="product-image">
                <span className="delivery-time">{item.time}</span>

                <img src={item.image} alt={item.name} />
              </div>

              <div className="product-details">

                <h4>{item.name}</h4>

                <p className="product-weight">{item.weight}</p>

                <div className="product-price-row">

                  <h3>₹{item.price}</h3>

                  {cart[item.id] > 0 ? (

                    <div className="add-quantity">

                      <button onClick={() => removeItem(item.id)}>
                        -
                      </button>

                      <span>{cart[item.id]}</span>

                      <button onClick={() => addItem(item.id)}>
                        +
                      </button>

                    </div>

                  ) : (

                    <button
                      className="add-btn"
                      onClick={() => addItem(item.id)}
                    >
                      ADD
                    </button>

                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-message">No vegetables found.</p>
        )}

      </section>

      {/* CART FOOTER */}

      {totalItems > 0 && (

        <div className="blinkit-cart-footer">

          <div>
            <h3>{totalItems} Items</h3>
            <p>₹{totalPrice}</p>
          </div>

          <button onClick={() => alert("Cart page coming soon!")}>
            View Cart →
          </button>

        </div>

      )}

    </div>
  );
}

export default Veg;