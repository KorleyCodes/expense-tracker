import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

// Matched to `categories` by position, so a category always keeps its color.
// The order keeps neighboring slices distinguishable for color-blind readers.
const COLORS = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2"];

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const formatCurrency = (value) => currency.format(value);

function SpendingChart({ transactions, categories }) {
  const data = categories
    .map((category, index) => ({
      category,
      fill: COLORS[index % COLORS.length],
      total: transactions
        .filter(t => t.type === "expense" && t.category === category)
        .reduce((sum, t) => sum + t.amount, 0),
    }))
    .filter(d => d.total > 0);

  const totalSpent = data.reduce((sum, d) => sum + d.total, 0);
  const formatPercent = (value) => `${((value / totalSpent) * 100).toFixed(1)}%`;

  return (
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <div className="spending-chart-body">
          <div className="spending-chart-pie">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={data}
                  dataKey="total"
                  nameKey="category"
                  outerRadius="95%"
                  startAngle={90}
                  endAngle={-270}
                  stroke="#fff"
                  strokeWidth={2}
                />
                <Tooltip
                  formatter={(value) => `${formatCurrency(value)} (${formatPercent(value)})`}
                  itemStyle={{ color: "#333" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="spending-legend">
            {data.map(d => (
              <li key={d.category}>
                <span className="spending-swatch" style={{ background: d.fill }} />
                <span className="spending-name">{d.category}</span>
                <span>{formatCurrency(d.total)}</span>
                <span className="spending-percent">{formatPercent(d.total)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default SpendingChart
