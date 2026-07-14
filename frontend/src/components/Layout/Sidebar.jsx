import './Sidebar.css';

const menuItems = [
  { key: 'dashboard', icon: '⊞', label: '仪表盘', active: true },
  { key: 'users',     icon: '👥', label: '用户管理' },
  { key: 'orders',    icon: '📋', label: '订单管理' },
  { key: 'products',  icon: '📦', label: '商品管理' },
  { key: 'analytics', icon: '📊', label: '数据分析' },
  { key: 'settings',  icon: '⚙️', label: '系统设置' },
];

export default function Sidebar({ collapsed }) {
  return (
    <div className={`sidebar${collapsed ? ' collapsed' : ''}`}>
      {/* 菜单列表 */}
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <div
            key={item.key}
            className={`sidebar-item${item.active ? ' active' : ''}`}
            title={collapsed ? item.label : undefined}
          >
            <span className="sidebar-item-icon">{item.icon}</span>
            {!collapsed && <span className="sidebar-item-label">{item.label}</span>}
            {item.active && !collapsed && <span className="sidebar-item-dot" />}
          </div>
        ))}
      </nav>

      {/* 底部装饰 */}
      {!collapsed && (
        <div className="sidebar-footer">
          <div className="sidebar-footer-line" />
          <div className="sidebar-footer-text">
            <span>如意 · 万事如意</span>
          </div>
        </div>
      )}
    </div>
  );
}