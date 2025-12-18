import { useState } from "react";
import "./AddProduct.css";

function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    image: ""
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://13.233.157.118:5000/api/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    alert("Product added!");
  };

  return (
    <div className="add-product">

      <form className="form" onSubmit={handleSubmit}>
        <input className="ip" name="name" placeholder="Name" onChange={handleChange} />
        <input className="ip" name="description" placeholder="Description" onChange={handleChange} />
        <input className="ip" name="price" type="number" placeholder="Price" onChange={handleChange} />
        <input className="ip" name="image" placeholder="Image URL" onChange={handleChange} />
        <button>Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;
