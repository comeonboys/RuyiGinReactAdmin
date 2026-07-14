import Header from './Header';
import Sidebar from './Sidebar';

export default function Layout({ children, collapsed, onToggle }) {
  return (
    <div className={`app-layout${collapsed ? ' collapsed' : ''}`}>
      <header className="app-header">
        <Header collapsed={collapsed} onToggle={onToggle} />
      </header>
      <aside className="app-sidebar">
        <Sidebar collapsed={collapsed} />
      </aside>
      <main className="app-content">
        {children}
      </main>
    </div>
  );
}