import React from "react";

function Cart({ cart, removeFromCart }) {

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">

      <h2>Shopping Cart</h2>

      {cart.length === 0 && <p>No items in cart</p>}

      {cart.map((item, index) => (
        <div key={index} className="cart-item">

          <span>
            {item.name} - ${item.price}
          </span>

          <button onClick={() => removeFromCart(index)}>
            Remove
          </button>

        </div>
      ))}

      {cart.length > 0 && (
        <div className="total">
          Total: ${total}
        </div>
      )}

    </div>
  );
}

export default Cart;