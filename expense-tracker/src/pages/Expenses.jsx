import { useEffect, useState } from "react";
import { addExpenseApi, getExpensesApi, deleteExpenseApi } from "../api/expenses";
import Toast from "../components/Toast";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ description: "", amount: 0 });
  const [error, setError] = useState(null);

  useEffect(() => {
    getExpensesApi().then(setExpenses);
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const newExpense = await addExpenseApi(form);
      setExpenses([...expenses, newExpense]);
      setForm({ description: "", amount: 0 });
    } catch {
      setError("Failed to add expense");
    }
  };

  const handleDelete = async (id) => {
    await deleteExpenseApi(id);
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2>Expenses</h2>
      {error && <Toast message={error} type="danger" />}
      <form onSubmit={handleAdd} className="mb-3">
        <input className="form-control my-2" placeholder="Description"
          value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input className="form-control my-2" type="number" placeholder="Amount"
          value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
        <button className="btn btn-primary">Add Expense</button>
      </form>
      <ul className="list-group">
        {expenses.map((exp) => (
          <li key={exp.id} className="list-group-item d-flex justify-content-between">
            {exp.description} - ₹{exp.amount}
            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(exp.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}