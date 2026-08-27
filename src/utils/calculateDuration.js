// Formats the gap between check-in and check-out as "X Hours Y Minutes".
// Falls back gracefully while a visitor is still inside (no check-out yet).

export function calculateDurationMinutes(checkIn, checkOut) {
  if (!checkIn || !checkOut) return null;
  const start = new Date(checkIn).getTime();
  const end = new Date(checkOut).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return null;
  return Math.round((end - start) / 60000);
}

export function formatDuration(totalMinutes) {
  if (totalMinutes === null || totalMinutes === undefined) return '—';
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const parts = [];
  if (hours > 0) parts.push(`${hours} Hour${hours === 1 ? '' : 's'}`);
  parts.push(`${minutes} Minute${minutes === 1 ? '' : 's'}`);
  return parts.join(' ');
}

export function calculateDuration(checkIn, checkOut) {
  return formatDuration(calculateDurationMinutes(checkIn, checkOut));
}

export function formatClock(dateString) {
  if (!dateString) return '—';
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

export function formatDateTime(dateString) {
  if (!dateString) return '—';
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function isToday(dateString) {
  if (!dateString) return false;
  const d = new Date(dateString);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}
