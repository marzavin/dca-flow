import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

import KeyValueModel from '../types/KeyValueModel';

const COLORS = ['#3988ff', '#22d8a3', '#8657ff', '#ff9654', '#f05b5b', '#647594'];

interface Props {
  shares: KeyValueModel<string, number>[];
}

function AllocationChart({ shares }: Props) {
  const chartItems = shares.map((item, index) => {
    return { key: item.key, value: item.value * 100, fill: COLORS[index % COLORS.length] };
  });

  return (
    <section className="panel allocation-panel">
      <div className="panel-heading">
        <div>
          <h2>Asset Allocation</h2>
          <p className="panel-subtitle">The distribution of crypto holdings</p>
        </div>
      </div>
      <div className="allocation-chart">
        <div className="donut-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartItems}
                dataKey="value"
                nameKey="key"
                innerRadius="65%"
                outerRadius="91%"
                stroke="none"
              ></Pie>
              <Tooltip
                formatter={(v) => `${v}%`}
                contentStyle={{
                  background: 'var(--tooltip)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  color: 'var(--text)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-center">
            <strong>{chartItems.length}</strong>
            <span>{chartItems.length === 1 ? 'asset' : 'assets'}</span>
          </div>
        </div>
        <div className="legend">
          {chartItems.map((item) => (
            <div className="legend-row" key={item.key}>
              <span className="legend-name">
                <i style={{ background: item.fill }} />
                {item.key}
              </span>
              <b>{item.value.toFixed(2)}%</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AllocationChart;
