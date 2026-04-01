import { useState } from "react";
import ProductCard from "./ProductCard";

import laptopImg from "./assets/laptop.png";
import phoneImg from "./assets/phone.png";
import headphoneImg from "./assets/headphone.png";
import watchImg from "./assets/watch.png";
import cameraImg from "./assets/camera.png";
import tabletImg from "./assets/tablet.png";

function ProductList() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    { id: 1, title: "Laptop", price: 1200, image: laptopImg, desc: "Powerful laptop for work" },
    { id: 2, title: "Phone", price: 800, image: phoneImg, desc: "Smart phone with great camera" },
    { id: 3, title: "Headphones", price: 200, image: headphoneImg, desc: "Noise cancelling headphones" },
    { id: 4, title: "Watch", price: 300, image: watchImg, desc: "Smart watch with fitness tracking" },
    { id: 5, title: "Camera", price: 900, image: cameraImg, desc: "High resolution digital camera" },
    { id: 6, title: "Tablet", price: 600, image: tabletImg, desc: "Portable tablet for entertainment" },
  ];

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
            onView={() => setSelectedProduct(product)}
          />
        ))}
      </div>

      {selectedProduct && (
        <div style={{ marginTop: "20px", border: "2px solid black", padding: "15px" }}>
          <h2>Product Details</h2>
          <img src={selectedProduct.image} width="200" />
          <h3>{selectedProduct.title}</h3>
          <p>Price: ${selectedProduct.price}</p>
          <p>{selectedProduct.desc}</p>
        </div>
      )}
    </>
  );
}

export default ProductList;
