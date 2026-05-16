import { useEffect, useState } from "react";
import { addIncomeApi, getIncomeByUserApi, deleteIncomeApi } from "../api/income";
import { useAuth } from "../context/AuthContext";
import Toast from "../components/Toast";

export default function Income() {
  const { user } = useAuth();
  const [income, setIncome] = useState([]);
  const [form, setForm] = useState({ source: "", amount: 0 });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) getIncomeByUserApi(user.id).then(setIncome);
  }, [user]);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const newIncome = await addIncomeApi(user.id, form);
      setIncome([...income, newIncome]);
      setForm({ source: "", amount: 0 });
    } catch {
      setError("Failed to add income");
    }
  };

  const handleDelete = async (id) => {
    await deleteIncomeApi(id, user.id);
    setIncome(income.filter((i) => i.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2>Income</h2>
      {error && <Toast message={error} type="danger" />}
      <form onSubmit={handleAdd} className="mb-3">
        <input className="form-control my-2" placeholder="Source"
          value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} />
        <input className="form-control my-2" type="number" placeholder="Amount"
          value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
        <button className="btn btn-primary">Add Income</button>
      </form>
      <ul className="list-group">
        {income.map((inc) => (
          <li key={inc.id} className="list-group-item d-flex justify-content-between">
            {inc.source} - ₹{inc.amount}
            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(inc.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}