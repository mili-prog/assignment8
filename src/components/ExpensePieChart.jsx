import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const COLORS = [
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#6366F1",
  "#06B6D4",
  "#EC4899",
  "#8B5CF6",
  "#64748B"
];

function ExpensePieChart({ transactions }) {

  const expenses = transactions.filter(
    t => t.type === "expense"
  );

  const categoryData = Object.values(
    expenses.reduce((acc, item) => {

      acc[item.category] ??= {
        name: item.category,
        value: 0
      };

      acc[item.category].value += Number(item.amount);

      return acc;

    }, {})
  );

  return (
    <div className="chart-card">

      <h2>Expenses by Category</h2>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>

          <Pie
            data={categoryData}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {categoryData.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />

        </PieChart>
      </ResponsiveContainer>

    </div>
  );
}

export default ExpensePieChart;