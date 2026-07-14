import { useEffect } from 'react';
import StatCard from './StatCard';
import BarChart from './BarChart';
import DataTable from './DataTable';
import { statCards, monthlyRevenue, recentOrders, systemStatus } from '../../mock/dashboardData';
import './Dashboard.css';

const orderColumns = [
  { key: 'id',       title: '订单编号' },
  { key: 'user',     title: '用户' },
  { key: 'product',  title: '商品' },
  { key: 'amount',   title: '金额' },
  { key: 'status',   title: '状态' },
  { key: 'time',     title: '时间' },
];

export default function Dashboard() {
  // 实时时钟
  useEffect(() => {
    function tick() {
      const now = new Date();
      const str = now.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      const el = document.getElementById('header-time');
      if (el) el.textContent = str;
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="dashboard">
      {/* 欢迎横幅 */}
      <div className="dashboard-banner">
        <div className="banner-content">
          <h1 className="banner-greeting">
            <span className="banner-ruyi">如意</span> 欢迎回来
          </h1>
          <p className="banner-subtitle">
            跃达 · 系统运行正常 · 今日访问量 <span className="mono">4,821</span>
          </p>
        </div>
        <div className="banner-deco">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" opacity="0.15">
            <circle cx="40" cy="40" r="38" stroke="var(--gold)" strokeWidth="1" />
            <circle cx="40" cy="40" r="28" stroke="var(--gold)" strokeWidth="0.5" strokeDasharray="4 4" />
            <circle cx="40" cy="40" r="18" stroke="var(--gold)" strokeWidth="0.5" />
            <path d="M40 22v36M22 40h36" stroke="var(--gold)" strokeWidth="0.5" opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* 统计卡片区 */}
      <div className="dashboard-stats">
        {statCards.map(({ key, ...card }) => (
          <StatCard key={key} {...card} />
        ))}
      </div>

      {/* 图表 + 状态区 */}
      <div className="dashboard-charts">
        <div className="charts-main">
          <BarChart data={monthlyRevenue} title="📊 月度营收趋势" />
        </div>
        <div className="charts-side">
          {/* 系统状态面板 */}
          <div className="system-status glass-panel">
            <h3 className="system-status-title">⚡ 系统状态</h3>
            <div className="system-status-list">
              {systemStatus.map(item => (
                <div key={item.name} className="status-item">
                  <div className="status-item-header">
                    <span className="status-item-name">{item.name}</span>
                    <span className={`status-item-value ${item.color}`}>
                      {item.value}{item.unit}
                    </span>
                  </div>
                  <div className="status-bar-track">
                    <div
                      className={`status-bar-fill ${item.color}`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 最近订单表格 */}
      <div className="dashboard-table">
        <DataTable title="📋 最近订单" columns={orderColumns} data={recentOrders} />
      </div>
    </div>
  );
}