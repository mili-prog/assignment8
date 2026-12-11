import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function IncomeExpenseBarChart({ transactions }) {

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const data = [
    { name: "Financial Overview", Income: income, Expense: expense }
  ];

  return (
    <div className="chart-card">

      <h2>Income vs Expense</h2>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>

          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Bar dataKey="Income" fill="#10B981" />
          <Bar dataKey="Expense" fill="#EF4444" />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default IncomeExpenseBarChart;