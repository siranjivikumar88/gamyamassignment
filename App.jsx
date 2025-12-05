import { useEffect, useState, useMemo } from "react";
import { getProducts, deleteProduct } from "./features/ProductService";
import ProductList from "./features/ProductList";
import ProductForm from "./features/ProductForm";
import SearchBar from "./component/SearchBar";
import ToggleView from "./component/ToggleView";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [view, setView] = useState("table");
  const [editProduct, setEditProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  // Show toast notification
  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  // Get unique categories
  const categories = useMemo(() => {
    const cats = [...new Set(products.map((p) => p.category))];
    return ["All", ...cats.sort()];
  }, [products]);

 
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((p) => {
      const searchTerm = search.toLowerCase().replace(/\s+/g, '');
      const productName = p.name.toLowerCase().replace(/\s+/g, '');
      const productCategory = p.category.toLowerCase();
      const productDescription = p.description?.toLowerCase() || '';
      
      // Search in name, category, and description
      return productName.includes(searchTerm) || 
             productCategory.includes(search.toLowerCase()) ||
             productDescription.includes(search.toLowerCase()) ||
             p.name.toLowerCase().includes(search.toLowerCase());
    });

    // Category filter
    if (categoryFilter !== "All") {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "stock") return a.stock - b.stock;
      return 0;
    });

    return sorted;
  }, [products, search, categoryFilter, sortBy]);

  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(deleteProduct(id, products));
      showToast("Product deleted successfully!", "error");
    }
  };

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}

      <header className="app-header">
        <h1>Gamyam Product Dashboard</h1>
        <p className="subtitle">Manage your inventory with ease</p>
      </header>

      <div className="top-bar">
        <div className="search-filter-container">
          <SearchBar setSearch={setSearch} />
          
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="category-filter"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "All" ? "All Categories" : cat}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="name">Sort by Name</option>
            <option value="price">Sort by Price</option>
            <option value="stock">Sort by Stock</option>
          </select>
        </div>

        <ToggleView view={view} setView={setView} />
      </div>

      <ProductForm
        products={products}
        setProducts={setProducts}
        editProduct={editProduct}
        setEditProduct={setEditProduct}
        showToast={showToast}
      />

      <ProductList
        products={filteredProducts}
        view={view}
        setEditProduct={setEditProduct}
        onDelete={handleDeleteProduct}
      />
    </div>
  );
}

export default App;