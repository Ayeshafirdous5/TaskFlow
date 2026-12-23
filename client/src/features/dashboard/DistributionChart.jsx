import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

function DistributionChart({ title, description, data, emptyMessage }) {
  const total = data.reduce((sum, item) => sum + item.count, 0)

  return (
    <section
      className={`dashboard-panel distribution-panel${total === 0 ? ' distribution-panel-empty' : ''}`}
    >
      <header className="panel-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </header>

      {total === 0 ? (
        <div className="chart-empty">{emptyMessage}</div>
      ) : (
        <div className="distribution-chart">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart accessibilityLayer>
              <Pie
                data={data}
                dataKey="count"
                innerRadius="62%"
                nameKey="label"
                outerRadius="88%"
                paddingAngle={3}
                stroke="var(--color-surface)"
                strokeWidth={3}
              >
                {data.map((item) => (
                  <Cell key={item.value} fill={item.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  color: 'var(--color-ink)',
                  fontSize: '12px',
                }}
                formatter={(value, name) => [value, name]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="distribution-total">
            <strong>{total}</strong>
            <span>tasks</span>
          </div>
        </div>
      )}
      <ul className="chart-legend">
        {data.map((item) => (
          <li key={item.value}>
            <span
              aria-hidden="true"
              className="legend-dot"
              style={{ backgroundColor: item.color }}
            />
            <span>{item.label}</span>
            <strong>{item.count}</strong>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default DistributionChart
