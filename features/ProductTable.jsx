const ProductTable = ({ products, setEditProduct, onDelete }) => {
  const getStockClass = (stock) => {
    if (stock > 20) return "stock-high";
    if (stock > 10) return "stock-medium";
    return "stock-low";
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Category</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>₹{p.price}</td>
            <td>{p.category}</td>
            <td>
              <span className={`stock-badge ${getStockClass(p.stock)}`}>
                {p.stock}
              </span>
            </td>
            <td>
              <div className="action-buttons">
                <button onClick={() => setEditProduct(p)} className="btn btn-edit">
                  Edit
                </button>
                <button onClick={() => onDelete(p.id)} className="btn btn-danger">
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductTable;