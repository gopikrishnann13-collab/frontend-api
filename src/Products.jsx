import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Products.css";

function Products() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    console.log("🚀 FETCHING PRODUCTS...");
    fetch("http://13.233.157.118:5000/api/products")
      .then(res => res.json())
      .then(data => {
        console.log("✅ PRODUCTS FROM API:", data);
        setProducts(data);
      })
      .catch(err => console.error("❌ FETCH ERROR:", err));
  }, []);

  return (
    <>
      <h1 className="product-head">Products</h1>

      <div className="product-container">
        {products.map(product => (
          <div className="product" key={product._id}>
            <img src={product.image} alt={product.name} width="200" />
            <h3 className="product-title">{product.name}</h3>
            <p>₹{product.price}</p>
            <Link className="product-link" to={`/products/${product._id}`}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}

export default Products;
