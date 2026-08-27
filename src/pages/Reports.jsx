import { useMemo } from 'react';
import { useVisitors } from '../context/VisitorContext';
import DashboardCards from '../components/DashboardCards';
import { exportVisitorsToCSV } from '../utils/exportCSV';
import { exportVisitorsToPDF } from '../utils/exportPDF';
import { isToday } from '../utils/calculateDuration';

export default function Reports() {
  const { visitors, stats } = useVisitors();

  const byDepartment = useMemo(() => {
    const counts = {};
    visitors.forEach((v) => {
      const key = v.department || 'Unspecified';
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [visitors]);

  const maxCount = byDepartment.length ? byDepartment[0][1] : 0;

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1>Reports</h1>
          <p className="page__subtitle">Summary of all visitor activity</p>
        </div>
        <div className="page__header-actions">
          <button className="btn btn--ghost" onClick={() => exportVisitorsToCSV(visitors, 'visitor-report.csv')}>
            Export CSV
          </button>
          <button className="btn btn--ghost" onClick={() => exportVisitorsToPDF(visitors, 'visitor-report.pdf')}>
            Export PDF
          </button>
        </div>
      </div>

      <DashboardCards stats={stats} />

      <div className="panel">
        <div className="panel__header">
          <h2>Visits by Department</h2>
        </div>
        {byDepartment.length === 0 ? (
          <p className="empty-state__hint">No visitor records yet.</p>
        ) : (
          <ul className="bar-list">
            {byDepartment.map(([dept, count]) => (
              <li key={dept} className="bar-list__row">
                <span className="bar-list__label">{dept}</span>
                <div className="bar-list__track">
                  <div
                    className="bar-list__fill"
                    style={{ width: `${maxCount ? (count / maxCount) * 100 : 0}%` }}
                  />
                </div>
                <span className="bar-list__value mono">{count}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="panel">
        <div className="panel__header">
          <h2>Snapshot</h2>
        </div>
        <dl className="snapshot-grid">
          <div className="snapshot-grid__item">
            <dt>Total Visitors Logged</dt>
            <dd>{stats.totalCount}</dd>
          </div>
          <div className="snapshot-grid__item">
            <dt>Checked In Today</dt>
            <dd>{visitors.filter((v) => isToday(v.checkInTime)).length}</dd>
          </div>
          <div className="snapshot-grid__item">
            <dt>Currently Inside</dt>
            <dd>{stats.insideCount}</dd>
          </div>
          <div className="snapshot-grid__item">
            <dt>Completed Visits</dt>
            <dd>{stats.completedCount}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
