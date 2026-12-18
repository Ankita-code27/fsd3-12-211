import React, { useState, useEffect } from "react";

const ProductList19 = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      const resp = await fetch("https://dummyjson.com/products");

      if (!resp.ok) {
        throw new Error("Products not found");
      }

      const data = await resp.json();
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Total {products.length} products found</h1>

      {products.map((product) => {
        const { id, title, thumbnail, price, rating, description } = product;

        return (
          <div key={id}>
            <h2>{title}</h2>

            <img src={thumbnail} alt={title} width="150" />

            <p>Price: ${price}</p>
            <p>Rating: {rating}</p>
            <p>Description: {description}</p>

            <hr />
          </div>
        );
      })}
    </div>
  );
};

export default ProductList19;
