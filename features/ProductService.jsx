import products from "../data/Products.json";

 export const  getProducts = () => {
  return products;
};

export const addProduct = (product, products) => {
  const newProduct = {
    ...product,
    id: Date.now(),
    price: Number(product.price),
    stock: Number(product.stock),
    isActive: true,
    createdAt: new Date().toISOString(),
    tags: []
  };
  return [newProduct, ...products];
};

export const updateProduct = (product, products) => {
  return products.map((p) => 
    p.id === product.id 
      ? { ...product, price: Number(product.price), stock: Number(product.stock) }
      : p
  );
};

export const deleteProduct = (id, products) => {
  return products.filter((p) => p.id !== id);
};