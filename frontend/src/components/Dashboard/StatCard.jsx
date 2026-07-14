import './StatCard.css';

export default function StatCard({ title, value, change, trend, icon, color = 'blue' }) {
  const isUp = trend === 'up';

  return (
    <div className={`stat-card ${color} chinese-corner card-3d`}>
      <div className="stat-card-header">
        <span className="stat-card-icon">{icon}</span>
        <span className="stat-card-title">{title}</span>
      </div>
      <div className="stat-card-body">
        <span className="stat-card-value led-text">{value}</span>
      </div>
      <div className="stat-card-footer">
        <span className={`stat-card-change ${isUp ? 'up' : 'down'}`}>
          <span className="stat-change-arrow">{isUp ? '▲' : '▼'}</span>
          {change}
        </span>
        <span className="stat-card-period">较上月</span>
      </div>
    </div>
  );
}