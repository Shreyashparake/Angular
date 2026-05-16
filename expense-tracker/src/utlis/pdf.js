import jsPDF from "jspdf";
import "jspdf-autotable";

/**
 * Export expenses and income to PDF
 * @param {Array} expenses - list of expense objects { description, amount }
 * @param {Array} income - list of income objects { source, amount }
 */
export const exportFinancePdf = (expenses, income) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Expense Tracker Report", 14, 22);

  // Expenses table
  doc.setFontSize(14);
  doc.text("Expenses", 14, 35);
  doc.autoTable({
    startY: 40,
    head: [["Description", "Amount"]],
    body: expenses.map((e) => [e.description, `₹${e.amount}`]),
  });

  // Income table
  const finalY = doc.lastAutoTable.finalY + 10;
  doc.text("Income", 14, finalY);
  doc.autoTable({
    startY: finalY + 5,
    head: [["Source", "Amount"]],
    body: income.map((i) => [i.source, `₹${i.amount}`]),
  });

  // Save PDF
  doc.save("finance-report.pdf");
};