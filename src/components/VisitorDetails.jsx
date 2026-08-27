import { formatDateTime, calculateDuration } from '../utils/calculateDuration';

const ROWS = [
  { key: 'name', label: 'Name' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'email', label: 'Email' },
  { key: 'company', label: 'Company' },
  { key: 'purpose', label: 'Purpose' },
  { key: 'personToMeet', label: 'Person to Meet' },
  { key: 'department', label: 'Department' },
  { key: 'idProof', label: 'ID Proof' },
  { key: 'numberOfVisitors', label: 'Number of Visitors' },
  { key: 'vehicleNumber', label: 'Vehicle Number' },
  { key: 'remarks', label: 'Remarks' },
];

export default function VisitorDetails({ visitor }) {
  const idProof = [visitor.idProofType, visitor.idProofNumber].filter(Boolean).join(' — ');

  const data = {
    ...visitor,
    idProof,
  };

  return (
    <div className="visitor-details">
      {visitor.photo && (
        <div className="visitor-details__photo">
          <img src={visitor.photo} alt={visitor.name} />
        </div>
      )}
      <dl className="visitor-details__grid">
        {ROWS.map((row) => (
          <div className="visitor-details__row" key={row.key}>
            <dt>{row.label}</dt>
            <dd>{data[row.key] || '—'}</dd>
          </div>
        ))}
        <div className="visitor-details__row">
          <dt>Check In</dt>
          <dd className="mono">{formatDateTime(visitor.checkInTime)}</dd>
        </div>
        <div className="visitor-details__row">
          <dt>Check Out</dt>
          <dd className="mono">{visitor.checkOutTime ? formatDateTime(visitor.checkOutTime) : '—'}</dd>
        </div>
        <div className="visitor-details__row">
          <dt>Duration</dt>
          <dd>{calculateDuration(visitor.checkInTime, visitor.checkOutTime)}</dd>
        </div>
        <div className="visitor-details__row">
          <dt>Status</dt>
          <dd>
            <span className={`status-pill status-pill--${visitor.status === 'Inside' ? 'inside' : 'completed'}`}>
              {visitor.status}
            </span>
          </dd>
        </div>
      </dl>
    </div>
  );
}
