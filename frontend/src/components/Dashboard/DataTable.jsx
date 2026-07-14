import './DataTable.css';

const statusMap = {
  completed:  { label: '已完成', className: 'status-completed' },
  pending:    { label: '待处理', className: 'status-pending' },
  processing: { label: '处理中', className: 'status-processing' },
  refunded:   { label: '已退款', className: 'status-refunded' },
};

export default function DataTable({ title, columns, data }) {
  return (
    <div className="data-table glass-panel">
      <div className="data-table-header">
        <h3 className="data-table-title">{title}</h3>
        <span className="data-table-view-all">查看全部 →</span>
      </div>
      <div className="data-table-wrap">
        <table className="data-table-table">
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col.key}>{col.title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={row.id || i}>
                {columns.map(col => {
                  const val = row[col.key];
                  if (col.key === 'status') {
                    const s = statusMap[val] || { label: val, className: '' };
                    return (
                      <td key={col.key}>
                        <span className={`status-tag ${s.className}`}>{s.label}</span>
                      </td>
                    );
                  }
                  if (col.key === 'amount') {
                    return <td key={col.key} className="col-amount mono led-text">{val}</td>;
                  }
                  return <td key={col.key}>{val}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}