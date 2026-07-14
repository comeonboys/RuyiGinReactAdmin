import './Header.css';

export default function Header({ collapsed, onToggle }) {
  return (
    <div className="header">
      {/* 左侧：折叠按钮 + Logo */}
      <div className="header-left">
        <button className="header-toggle" onClick={onToggle} title={collapsed ? '展开侧栏' : '收起侧栏'}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="3" y="4" width="14" height="1.6" rx="0.8" fill="currentColor" />
            <rect x="3" y="9" width="14" height="1.6" rx="0.8" fill="currentColor" />
            <rect x="3" y="14" width="10" height="1.6" rx="0.8" fill="currentColor" />
          </svg>
        </button>
        <div className="header-brand">
          <span className="header-logo">🔷</span>
          <span className="header-title">
            <span className="header-title-ruyi">如意</span>
            <span className="header-title-sub">管理系统</span>
          </span>
        </div>
      </div>

      {/* 右侧：用户信息 */}
      <div className="header-right">
        <div className="header-time" id="header-time" />
        <div className="header-user">
          <div className="header-avatar">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="header-username">王跃达</span>
        </div>
      </div>
    </div>
  );
}