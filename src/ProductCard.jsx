function ProductCard({ title, price, image, onView }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", width: "200px" }}>
      <img src={image} alt={title} width="150" />
      <h3>{title}</h3>
      <p>Price: ${price}</p>
      <button  onClick={onView}>Details</button>
    </div>
  );
}

export default ProductCard;
