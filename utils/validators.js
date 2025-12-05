export const validateProduct = (form) => {
  const errors = {};

  // Name validation
  if (!form.name.trim()) {
    errors.name = "Product name is required";
  } else if (form.name.trim().length < 3) {
    errors.name = "Name must be at least 3 characters";
  } else if (form.name.trim().length > 50) {
    errors.name = "Name must not exceed 50 characters";
  }

  // Price validation
  if (!form.price) {
    errors.price = "Price is required";
  } else if (Number(form.price) <= 0) {
    errors.price = "Price must be greater than 0";
  } else if (Number(form.price) > 1000000) {
    errors.price = "Price seems too high";
  }

  // Category validation
  if (!form.category.trim()) {
    errors.category = "Category is required";
  } else if (form.category.trim().length < 2) {
    errors.category = "Category must be at least 2 characters";
  }

  // Stock validation
  if (form.stock === "") {
    errors.stock = "Stock quantity is required";
  } else if (Number(form.stock) < 0) {
    errors.stock = "Stock cannot be negative";
  } else if (Number(form.stock) > 10000) {
    errors.stock = "Stock quantity seems too high";
  }

  // Description validation (optional but with max length)
  if (form.description && form.description.length > 500) {
    errors.description = "Description must not exceed 500 characters";
  }

  return errors;
};