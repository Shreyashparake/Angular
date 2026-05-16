import api from "./axios";

// Add income
export const addIncomeApi = async (userId, income) => {
  const res = await api.post(`/income/add/${userId}`, income);
  return res.data;
};

// Update income
export const updateIncomeApi = async (id, userId, income) => {
  const res = await api.put(`/income/update/${id}/${userId}`, income);
  return res.data;
};

// Delete income
export const deleteIncomeApi = async (id, userId) => {
  const res = await api.delete(`/income/delete/${id}/${userId}`);
  return res.data;
};

// Get all income for a user
export const getIncomeByUserApi = async (userId) => {
  const res = await api.get(`/income/user/${userId}`);
  return res.data;
};

// Get monthly income
export const getMonthlyIncomeApi = async (userId, year, month) => {
  const res = await api.get(`/income/monthly/${userId}/${year}/${month}`);
  return res.data;
};

// Get yearly income
export const getYearlyIncomeApi = async (userId, year) => {
  const res = await api.get(`/income/yearly/${userId}/${year}`);
  return res.data;
};