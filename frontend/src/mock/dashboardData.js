/**
 * 仪表盘 Mock 数据
 */

/** 统计卡片 */
export const statCards = [
  {
    key: 'users',
    title: '用户总数',
    value: '128,456',
    change: '+12.5%',
    trend: 'up',
    icon: '👥',
    color: 'blue',
  },
  {
    key: 'orders',
    title: '本月订单',
    value: '8,234',
    change: '+8.2%',
    trend: 'up',
    icon: '📋',
    color: 'gold',
  },
  {
    key: 'revenue',
    title: '月营收',
    value: '¥ 1,245,800',
    change: '+18.6%',
    trend: 'up',
    icon: '💰',
    color: 'green',
  },
  {
    key: 'active',
    title: '活跃会话',
    value: '3,421',
    change: '-3.1%',
    trend: 'down',
    icon: '⚡',
    color: 'purple',
  },
];

/** 月度营收图表 */
export const monthlyRevenue = [
  { month: '1月', revenue: 89 },
  { month: '2月', revenue: 72 },
  { month: '3月', revenue: 105 },
  { month: '4月', revenue: 93 },
  { month: '5月', revenue: 118 },
  { month: '6月', revenue: 132 },
  { month: '7月', revenue: 145 },
  { month: '8月', revenue: 128 },
  { month: '9月', revenue: 156 },
  { month: '10月', revenue: 142 },
  { month: '11月', revenue: 168 },
  { month: '12月', revenue: 195 },
];

/** 最近订单 */
export const recentOrders = [
  { id: 'ORD-20260714-001', user: '张明远', product: '云服务器 ECS Pro', amount: '¥ 3,299', status: 'completed', time: '10分钟前' },
  { id: 'ORD-20260714-002', user: '李思涵', product: '数据分析平台', amount: '¥ 12,800', status: 'completed', time: '25分钟前' },
  { id: 'ORD-20260714-003', user: '王大伟', product: 'API 网关服务', amount: '¥ 4,500', status: 'pending', time: '42分钟前' },
  { id: 'ORD-20260714-004', user: '赵雨桐', product: '云数据库 RDS', amount: '¥ 2,180', status: 'completed', time: '1小时前' },
  { id: 'ORD-20260714-005', user: '陈浩然', product: '容器服务 K8s', amount: '¥ 6,900', status: 'processing', time: '2小时前' },
  { id: 'ORD-20260713-018', user: '刘泽宇', product: '对象存储 OSS', amount: '¥ 890', status: 'completed', time: '3小时前' },
  { id: 'ORD-20260713-017', user: '周若琳', product: 'CDN加速服务', amount: '¥ 1,560', status: 'refunded', time: '5小时前' },
];

/** 系统状态 */
export const systemStatus = [
  { name: 'CPU 使用率', value: 34, unit: '%', color: 'blue' },
  { name: '内存使用率', value: 62, unit: '%', color: 'gold' },
  { name: '磁盘使用率', value: 48, unit: '%', color: 'green' },
  { name: '网络流量', value: 87, unit: 'Mbps', color: 'purple' },
];

/** 登录用户 */
export const currentUser = {
  name: '王跃达',
  role: '系统管理员',
  avatar: null,
};