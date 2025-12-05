import { useState } from "react";
import ProductTable from "./ProductTable";
import ProductCard from "./ProductCard";
import Pagination from "../component/Pagination";

const ProductList = ({ products, view, setEditProduct, onDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;

  const lastIndex = currentPage * perPage;
  const firstIndex = lastIndex - perPage;
  const currentProducts = products.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(products.length / perPage);

  return (
    <div className="products-container">
      <div className="products-header">
        <h2>Products</h2>
        <span className="products-count">{products.length} Total</span>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <h3>No Products Found</h3>
          <p>Start by adding your first product!</p>
        </div>
      ) : (
        <>
          {view === "table" ? (
            <ProductTable
              products={currentProducts}
              setEditProduct={setEditProduct}
              onDelete={onDelete}
            />
          ) : (
            <div className="grid-view">
              {currentProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  setEditProduct={setEditProduct}
                  onDelete={onDelete}
                />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              setCurrentPage={setCurrentPage}
            />
          )}
        </>
      )}
    </div>
  );
};

export default ProductList;