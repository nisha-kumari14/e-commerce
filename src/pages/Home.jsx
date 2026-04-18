import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "T-shirt", price: 499, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Shoes", price: 999, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Watch", price: 1499, image: "https://via.placeholder.com/150" },
];

function Home() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Our Products</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        {products.map((p) => (
          <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} image={p.image} />
        ))}
      </div>
    </div>
  );
}

export default Home;



