import './BarChart.css';

export default function BarChart({ data, title }) {
  const maxRevenue = Math.max(...data.map(d => d.revenue));

  return (
    <div className="bar-chart glass-panel">
      <div className="bar-chart-header">
        <h3 className="bar-chart-title">{title}</h3>
        <span className="bar-chart-subtitle">单位：万元</span>
      </div>
      <div className="bar-chart-body">
        {data.map((item, i) => {
          const height = (item.revenue / maxRevenue) * 100;
          const isHighest = item.revenue === maxRevenue;
          return (
            <div key={i} className="bar-column">
              <div className="bar-value-label">
                {item.revenue}
              </div>
              <div className="bar-track">
                <div
                  className={`bar-fill${isHighest ? ' peak' : ''}`}
                  style={{ height: `${height}%` }}
                >
                  {isHighest && <div className="bar-glow-dot" />}
                </div>
              </div>
              <div className="bar-month-label">{item.month}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}