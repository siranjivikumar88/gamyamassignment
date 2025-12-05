const ProductCard = ({ product, setEditProduct, onDelete }) => {
  const getStockClass = (stock) => {
    if (stock > 20) return "stock-high";
    if (stock > 10) return "stock-medium";
    return "stock-low";
  };

  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p className="card-price">₹{product.price}</p>
      <p className="card-info">
        <strong>Category:</strong> {product.category}
      </p>
      <p className="card-info">
        <strong>Stock:</strong>{" "}
        <span className={`stock-badge ${getStockClass(product.stock)}`}>
          {product.stock} units
        </span>
      </p>
      {product.description && (
        <p className="card-description">{product.description}</p>
      )}

      <div className="card-actions">
        <button onClick={() => setEditProduct(product)} className="btn btn-edit">
          Edit
        </button>
        <button onClick={() => onDelete(product.id)} className="btn btn-danger">
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;