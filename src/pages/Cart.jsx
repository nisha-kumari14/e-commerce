import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  if (cart.length === 0) {
    return <h1 style={{ textAlign: "center" }}>Your cart is empty.</h1>;
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Cart Items</h1>
      {cart.map(item => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default Cart;



