import { formatClock, calculateDuration } from '../utils/calculateDuration';

export default function VisitorTable({ visitors, onView, onEdit, onCheckOut, onDelete }) {
  if (visitors.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state__title">No visitors match this view</p>
        <p className="empty-state__hint">Try a different search term or filter, or register a new visitor.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="visitor-table">
        <thead>
          <tr>
            <th>Visitor</th>
            <th>Mobile</th>
            <th>Purpose</th>
            <th>Person</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Status</th>
            <th className="visitor-table__actions-head">Actions</th>
          </tr>
        </thead>
        <tbody>
          {visitors.map((v) => (
            <tr key={v.id}>
              <td>
                <div className="visitor-table__name-cell">
                  {v.photo ? (
                    <img src={v.photo} alt="" className="visitor-table__avatar" />
                  ) : (
                    <span className="visitor-table__avatar visitor-table__avatar--placeholder">
                      {v.name?.[0]?.toUpperCase() || '?'}
                    </span>
                  )}
                  <div>
                    <p className="visitor-table__name">{v.name}</p>
                    <p className="visitor-table__company">{v.company || '—'}</p>
                  </div>
                </div>
              </td>
              <td>{v.mobile}</td>
              <td>{v.purpose}</td>
              <td>{v.personToMeet}</td>
              <td className="mono">{formatClock(v.checkInTime)}</td>
              <td className="mono">{v.checkOutTime ? formatClock(v.checkOutTime) : '—'}</td>
              <td>
                <span className={`status-pill status-pill--${v.status === 'Inside' ? 'inside' : 'completed'}`}>
                  {v.status}
                </span>
              </td>
              <td>
                <div className="visitor-table__actions">
                  <button className="icon-btn" title="View" onClick={() => onView(v)}>
                    👁
                  </button>
                  <button className="icon-btn" title="Edit" onClick={() => onEdit(v)}>
                    ✎
                  </button>
                  {v.status === 'Inside' && (
                    <button className="icon-btn icon-btn--teal" title="Check Out" onClick={() => onCheckOut(v)}>
                      ⏻
                    </button>
                  )}
                  <button className="icon-btn icon-btn--rust" title="Delete" onClick={() => onDelete(v)}>
                    🗑
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function durationCell(v) {
  return calculateDuration(v.checkInTime, v.checkOutTime);
}
