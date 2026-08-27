import { calculateDuration } from './calculateDuration';

const COLUMNS = [
  { key: 'name', label: 'Visitor' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'company', label: 'Company' },
  { key: 'purpose', label: 'Purpose' },
  { key: 'personToMeet', label: 'Person to Meet' },
  { key: 'department', label: 'Department' },
  { key: 'checkInTime', label: 'Check-In' },
  { key: 'checkOutTime', label: 'Check-Out' },
  { key: 'status', label: 'Status' },
];

function escapeCell(value) {
  const str = String(value ?? '');
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportVisitorsToCSV(visitors, filename = 'visitors.csv') {
  const header = COLUMNS.map((c) => c.label).join(',');
  const rows = visitors.map((v) =>
    COLUMNS.map((c) => {
      if (c.key === 'checkInTime' || c.key === 'checkOutTime') {
        return escapeCell(v[c.key] ? new Date(v[c.key]).toLocaleString() : '');
      }
      return escapeCell(v[c.key]);
    }).join(',')
  );
  const durationRow = 'Duration';
  const csv = [header + ',' + durationRow]
    .concat(
      visitors.map((v, i) => rows[i] + ',' + escapeCell(calculateDuration(v.checkInTime, v.checkOutTime)))
    )
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
