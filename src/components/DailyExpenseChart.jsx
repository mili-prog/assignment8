import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function DailyExpenseChart({ transactions }) {

  const dailyData = Object.values(
    transactions
      .filter(t => t.type === "expense")
      .reduce((acc, item) => {

        acc[item.date] ??= {
          date: item.date,
          expense: 0
        };

        acc[item.date].expense += Number(item.amount);

        return acc;

      }, {})
  ).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="chart-card">

      <h2>Daily Expense Trend</h2>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={dailyData}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="expense"
            stroke="#10B981"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default DailyExpenseChart;