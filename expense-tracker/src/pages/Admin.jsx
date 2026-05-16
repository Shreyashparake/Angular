import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import Toast from "../components/Toast";

export default function Admin() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user?.role === "ADMIN") {
      api.get("/admin/users")
        .then((res) => setUsers(res.data))
        .catch(() => setError("Failed to load users"));
    }
  }, [user]);

  const toggleActive = async (id, active) => {
    try {
      await api.put(`/admin/users/${id}/active?active=${!active}`);
      setUsers(users.map((u) => u.id === id ? { ...u, active: !active } : u));
    } catch {
      setError("Failed to update user status");
    }
  };

  const deleteExpense = async (id) => {
    try {
      await api.delete(`/admin/expenses/${id}`);
      alert("Expense deleted by admin");
    } catch {
      setError("Failed to delete expense");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Admin Panel</h2>
      {error && <Toast message={error} type="danger" />}
      <h4 className="mt-3">Users</h4>
      <ul className="list-group">
        {users.map((u) => (
          <li key={u.id} className="list-group-item d-flex justify-content-between">
            {u.name} ({u.email}) - {u.active ? "Active" : "Inactive"}
            <button
              className="btn btn-sm btn-warning"
              onClick={() => toggleActive(u.id, u.active)}
            >
              Toggle Active
            </button>
          </li>
        ))}
      </ul>
      <h4 className="mt-4">Delete Expenses</h4>
      <p>Use expense IDs to delete directly:</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const id = e.target.expenseId.value;
          deleteExpense(id);
        }}
      >
        <input name="expenseId" className="form-control my-2" placeholder="Expense ID" />
        <button className="btn btn-danger">Delete Expense</button>
      </form>
    </div>
  );
}