import api from "./axios";

// Add a new category
export const addCategoryApi = async (category) => {
  const res = await api.post("/categories/add", category);
  return res.data;
};

// Get all categories
export const getCategoriesApi = async () => {
  const res = await api.get("/categories/lists");
  return res.data;
};

// Delete a category by ID
export const deleteCategoryApi = async (id) => {
  const res = await api.delete(`/categories/${id}`);
  return res.data;
};