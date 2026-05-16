import api from "./axios";

// Add a new expense
export const addExpenseApi = async (expense) => {
  const res = await api.post("/expenses/add", expense);
  return res.data;
};

// Update an expense
export const updateExpenseApi = async (id, expense) => {
  const res = await api.put(`/expenses/update/${id}`, expense);
  return res.data;
};

// Delete an expense
export const deleteExpenseApi = async (id) => {
  const res = await api.delete(`/expenses/delete/${id}`);
  return res.data;
};

// Get all expenses for current user
export const getExpensesApi = async () => {
  const res = await api.get("/expenses");
  return res.data;
};

// Get monthly expenses
export const getMonthlyExpensesApi = async (year, month) => {
  const res = await api.get(`/expenses/monthly?year=${year}&month=${month}`);
  return res.data;
};

// Get yearly expenses
export const getYearlyExpensesApi = async (year) => {
  const res = await api.get(`/expenses/yearly?year=${year}`);
  return res.data;
};