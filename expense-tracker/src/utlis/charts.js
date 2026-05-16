import { Chart } from "chart.js/auto";

let overviewChartInstance;
let financeChartInstance;
let categoryChartInstance;

/**
 * Render doughnut chart for overall totals
 */
export const renderOverviewChart = (expenses, income) => {
  const ctx = document.getElementById("overviewChart");
  if (!ctx) return;

  if (overviewChartInstance) overviewChartInstance.destroy();

  const expenseTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
  const incomeTotal = income.reduce((sum, i) => sum + i.amount, 0);

  overviewChartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Expenses", "Income"],
      datasets: [
        {
          data: [expenseTotal, incomeTotal],
          backgroundColor: ["#dc3545", "#28a745"],
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom" },
        title: { display: true, text: "Financial Overview" },
      },
    },
  });
};

/**
 * Render line chart for monthly expenses vs income
 */
export const renderFinanceChart = (expenses, income) => {
  const ctx = document.getElementById("financeChart");
  if (!ctx) return;

  if (financeChartInstance) financeChartInstance.destroy();

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const expenseByMonth = new Array(12).fill(0);
  const incomeByMonth = new Array(12).fill(0);

  expenses.forEach(e => {
    const m = new Date(e.date).getMonth();
    expenseByMonth[m] += e.amount;
  });
  income.forEach(i => {
    const m = new Date(i.date).getMonth();
    incomeByMonth[m] += i.amount;
  });

  financeChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: months,
      datasets: [
        {
          label: "Expenses",
          data: expenseByMonth,
          borderColor: "#dc3545",
          backgroundColor: "rgba(220,53,69,0.2)",
          fill: true,
        },
        {
          label: "Income",
          data: incomeByMonth,
          borderColor: "#28a745",
          backgroundColor: "rgba(40,167,69,0.2)",
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "top" },
        title: { display: true, text: "Monthly Expenses vs Income" },
      },
    },
  });
};

/**
 * Render pie chart for expense breakdown by category
 */
export const renderCategoryChart = (expenses) => {
  const ctx = document.getElementById("categoryChart");
  if (!ctx) return;

  if (categoryChartInstance) categoryChartInstance.destroy();

  const categories = [...new Set(expenses.map(e => e.category))];
  const data = categories.map(cat =>
    expenses.filter(e => e.category === cat).reduce((sum, e) => sum + e.amount, 0)
  );

  categoryChartInstance = new Chart(ctx, {
    type: "pie",
    data: {
      labels: categories,
      datasets: [
        {
          data,
          backgroundColor: ["#007bff","#28a745","#ffc107","#dc3545","#6610f2"],
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom" },
        title: { display: true, text: "Expense Breakdown by Category" },
      },
    },
  });
};