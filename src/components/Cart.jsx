
import React from "react";

function Cart({ cart }) {
  return (
    <div className="cart">
      <h2>Shopping Cart</h2>

      <p>Cart Total: {cart.length}</p>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map((product, index) => (
            <li key={`${product.id}-${index}`}>
              {product.name} is in your cart.
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
