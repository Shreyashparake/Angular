import { useEffect, useState } from "react";
import { getExpensesApi } from "../api/expenses";
import { getIncomeByUserApi } from "../api/income";
import { useAuth } from "../context/AuthContext";
import { renderOverviewChart, renderFinanceChart, renderCategoryChart } from "../utlis/charts";

export default function Dashboard() {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);

  useEffect(() => {
    if (user) {
      getExpensesApi().then(setExpenses);
      getIncomeByUserApi(user.id).then(setIncome);
    }
  }, [user]);

  useEffect(() => {
    if (expenses.length || income.length) {
      renderOverviewChart(expenses, income);
      renderFinanceChart(expenses, income);
      renderCategoryChart(expenses);
    }
  }, [expenses, income]);

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalIncome = income.reduce((sum, i) => sum + i.amount, 0);
  const balance = totalIncome - totalExpenses;

  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>

      {/* Summary Cards */}
      <div className="row text-center my-4">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Total Income</h5>
              <p className="fw-bold text-success">₹{totalIncome}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Total Expenses</h5>
              <p className="fw-bold text-danger">₹{totalExpenses}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Balance</h5>
              <p className="fw-bold">{balance >= 0 ? "₹" + balance : `-₹${Math.abs(balance)}`}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="row">
        <div className="col-md-4">
          <canvas id="overviewChart" height="100"></canvas>
        </div>
        <div className="col-md-8">
          <canvas id="financeChart" height="100"></canvas>
        </div>
      </div>
      <div className="row mt-5">
        <div className="col-md-12">
          <canvas id="categoryChart" height="100"></canvas>
        </div>
      </div>
    </div>
  );
}