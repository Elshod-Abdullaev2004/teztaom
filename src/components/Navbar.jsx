import React from "react";

function Navbar({ cartCount }) {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <a href="#" className="logo">
          tez<span>taom</span>
        </a>
        <button className="btn-orange cart-btn">
          Корзина{" "}
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
