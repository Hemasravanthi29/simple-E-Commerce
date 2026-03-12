import React from "react";

function Navbar({ cartCount }) {
  return (
    <div className="navbar">
      <h2>🛒 MyShop</h2>

      <div className="cart-badge">
        Cart: {cartCount}
      </div>
    </div>
  );
}

export default Navbar;