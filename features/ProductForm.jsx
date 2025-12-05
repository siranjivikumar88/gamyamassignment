import { useEffect, useState } from "react";
import { addProduct, updateProduct } from "./ProductService";
import { validateProduct } from "../utils/validators";

const emptyForm = {
  name: "",
  price: "",
  category: "",
  stock: "",
  description: "",
};

const ProductForm = ({ products, setProducts, editProduct, setEditProduct, showToast }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editProduct) {
      setForm(editProduct);
    } else {
      setForm(emptyForm);
    }
  }, [editProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateProduct(form);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      showToast("Please fix the errors in the form", "error");
      return;
    }

    if (editProduct) {
      setProducts(updateProduct(form, products));
      showToast("Product updated successfully!", "success");
      setEditProduct(null);
    } else {
      setProducts(addProduct(form, products));
      showToast("Product added successfully!", "success");
    }

    setForm(emptyForm);
    setErrors({});
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditProduct(null);
    setErrors({});
  };

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    // Clear error for this field
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  return (
    <div className="form-container">
      <h2>{editProduct ? "Edit Product" : "Add New Product"}</h2>
      
      <div className="form-grid">
        <div className="form-group">
          <label>
            Product Name <span style={{ color: 'red' }}>*</span>
          </label>
          <input
            placeholder="Enter product name"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={errors.name ? "error" : ""}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>
            Price (₹) <span style={{ color: 'red' }}>*</span>
          </label>
          <input
            type="number"
            placeholder="Enter price"
            value={form.price}
            onChange={(e) => handleChange("price", e.target.value)}
            className={errors.price ? "error" : ""}
          />
          {errors.price && <span className="error-message">{errors.price}</span>}
        </div>

        <div className="form-group">
          <label>
            Category <span style={{ color: 'red' }}>*</span>
          </label>
          <input
            placeholder="Enter category"
            value={form.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className={errors.category ? "error" : ""}
          />
          {errors.category && <span className="error-message">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label>Stock Quantity</label>
          <input
            type="number"
            placeholder="Enter stock"
            value={form.stock}
            onChange={(e) => handleChange("stock", e.target.value)}
            className={errors.stock ? "error" : ""}
          />
          {errors.stock && <span className="error-message">{errors.stock}</span>}
        </div>

        <div className="form-group full-width">
          <label>Description</label>
          <textarea
            placeholder="Enter product description (optional)"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            rows={3}
          />
        </div>
      </div>

      <div className="form-actions">
        <button onClick={handleSubmit} className="btn btn-primary">
          {editProduct ? "Update Product" : "Add Product"}
        </button>
        {editProduct && (
          <button onClick={handleCancel} className="btn btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductForm;