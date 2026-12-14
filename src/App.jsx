import React, { useState } from "react";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import "./App.css";

function App() {
  const [page, setPage] = useState("veg");

  return (
    <div>
      <nav className="main-navbar">
        <h2>QuickBasket 🛒</h2>

        <div className="nav-buttons">
          <button
            className={page === "veg" ? "active" : ""}
            onClick={() => setPage("veg")}
          >
            🥦 Veg
          </button>

          <button
            className={page === "nonveg" ? "active" : ""}
            onClick={() => setPage("nonveg")}
          >
            🍗 Non-Veg
          </button>
        </div>
      </nav>

      {page === "veg" ? <Veg /> : <NonVeg />}
    </div>
  );
}

export default App;
