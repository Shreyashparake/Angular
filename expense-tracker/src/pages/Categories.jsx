import { useEffect, useState } from "react";
import { addCategoryApi, getCategoriesApi, deleteCategoryApi } from "../api/categories";
import Toast from "../components/Toast";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "" });
  const [error, setError] = useState(null);

  useEffect(() => {
    getCategoriesApi().then(setCategories);
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const newCategory = await addCategoryApi(form);
      setCategories([...categories, newCategory]);
      setForm({ name: "" });
    } catch {
      setError("Failed to add category");
    }
  };

  const handleDelete = async (id) => {
    await deleteCategoryApi(id);
    setCategories(categories.filter((c) => c.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2>Categories</h2>
      {error && <Toast message={error} type="danger" />}
      <form onSubmit={handleAdd} className="mb-3">
        <input
          className="form-control my-2"
          placeholder="Category Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <button className="btn btn-primary">Add Category</button>
      </form>
      <ul className="list-group">
        {categories.map((cat) => (
          <li key={cat.id} className="list-group-item d-flex justify-content-between">
            {cat.name}
            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(cat.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}