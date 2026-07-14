import { useState } from 'react';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Dashboard/Dashboard';

export default function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)}>
      <Dashboard />
    </Layout>
  );
}