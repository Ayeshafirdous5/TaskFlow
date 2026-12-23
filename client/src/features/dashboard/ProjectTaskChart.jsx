import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function ProjectTaskChart({ data, hasTasks }) {
  const chartHeight = Math.max(220, data.length * 42)

  return (
    <section className="dashboard-panel project-chart-panel">
      <header className="panel-heading">
        <div>
          <h2>Tasks by project</h2>
          <p>Task distribution across your projects</p>
        </div>
      </header>
      {!hasTasks || data.length === 0 ? (
        <div className="chart-empty">
          Create tasks to see their distribution by project.
        </div>
      ) : (
        <div className="project-chart" style={{ height: chartHeight }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              accessibilityLayer
              data={data}
              layout="vertical"
              margin={{ top: 4, right: 24, bottom: 4, left: 4 }}
            >
              <CartesianGrid
                horizontal={false}
                stroke="var(--color-border)"
                strokeDasharray="3 3"
              />
              <XAxis
                allowDecimals={false}
                axisLine={false}
                tick={{ fill: 'var(--color-muted)', fontSize: 10 }}
                tickLine={false}
                type="number"
              />
              <YAxis
                axisLine={false}
                dataKey="name"
                tick={{ fill: 'var(--color-muted)', fontSize: 10 }}
                tickFormatter={(name) =>
                  name.length > 17 ? `${name.slice(0, 14)}...` : name}
                tickLine={false}
                type="category"
                width={112}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  color: 'var(--color-ink)',
                  fontSize: '12px',
                }}
                cursor={{ fill: 'var(--color-sidebar-hover)' }}
                formatter={(value) => [value, 'Tasks']}
              />
              <Bar
                dataKey="count"
                fill="var(--color-primary)"
                maxBarSize={24}
                radius={[0, 6, 6, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}

export default ProjectTaskChart
