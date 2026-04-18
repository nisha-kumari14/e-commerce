import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ id, name, price, image }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      width: "150px",
      textAlign: "center",
      borderRadius: "10px"
    }}>
      <img src={image} alt={name} style={{ width: "100%", borderRadius: "10px" }} />
      <h3>{name}</h3>
      <p>₹{price}</p>
      <button
        onClick={() => addToCart({ id, name, price, image })}
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          padding: "5px 10px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
