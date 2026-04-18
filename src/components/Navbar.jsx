import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "10px 20px",
      backgroundColor: "#333",
      color: "white"
    }}>
      <h2>My E-Commerce</h2>
      <div>
        <Link to="/" style={{ color: "white", marginRight: "15px", textDecoration: "none" }}>Home</Link>
        <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>Cart</Link>
      </div>
    </nav>
  );
}

export default Navbar;
