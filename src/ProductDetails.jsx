import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useContext } from "react";
import { CartContext } from "./context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`http://13.233.157.118:5000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="pd-container">
      <h2>{product.name}</h2>

      <img src={product.image} alt={product.name} />

      <p>
        <b>About:</b> {product.description}
      </p>

      <p>
        <b>Price:</b> ₹{product.price}
      </p>
      <div className="pd-actions">
  <button
  className="pd-button"
  onClick={() => addToCart(product)}
>
  Add to Cart
</button>

  <button className="pd-buy">Buy Now</button>
</div>

    </div>
  );
}

export default ProductDetails;
