import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatCurrency } from './currency.js'

function SpendingChart({ transactions, categories }) {
  const data = categories
    .map(category => ({
      category,
      total: transactions
        .filter(t => t.type === "expense" && t.category === category)
        .reduce((sum, t) => sum + t.amount, 0),
    }))
    .filter(d => d.total > 0)
    .sort((a, b) => b.total - a.total);

  const totalSpent = data.reduce((sum, d) => sum + d.total, 0);
  const formatPercent = (value) => `${((value / totalSpent) * 100).toFixed(1)}%`;

  return (
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 24, right: 0, bottom: 0, left: 30 }}>
            <XAxis
              type="category"
              dataKey="category"
              height={70}
              interval={0}
              angle={-35}
              textAnchor="end"
              axisLine={{ stroke: "#ddd" }}
              tickLine={false}
              tick={{ fill: "#333", fontSize: 13 }}
            />
            <YAxis type="number" domain={[0, "dataMax"]} hide />
            <Tooltip
              formatter={(value) => `${formatCurrency(value)} (${formatPercent(value)})`}
              itemStyle={{ color: "#333" }}
              cursor={{ fill: "#f5f5f5", stroke: "none" }}
            />
            <Bar dataKey="total" name="Spent" fill="#257de0" maxBarSize={24} radius={[4, 4, 0, 0]}>
              <LabelList dataKey="total" position="top" formatter={formatCurrency} fill="#333" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default SpendingChart
