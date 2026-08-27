import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { calculateDuration, formatDateTime } from './calculateDuration';

export function exportVisitorsToPDF(visitors, filename = 'visitors.pdf') {
  const doc = new jsPDF({ orientation: 'landscape' });

  doc.setFontSize(16);
  doc.text('Visitor Log', 14, 16);
  doc.setFontSize(10);
  doc.setTextColor(110);
  doc.text(`Generated ${new Date().toLocaleString()}`, 14, 22);

  const head = [
    ['Visitor', 'Mobile', 'Company', 'Purpose', 'Person to Meet', 'Check-In', 'Check-Out', 'Duration', 'Status'],
  ];
  const body = visitors.map((v) => [
    v.name || '',
    v.mobile || '',
    v.company || '',
    v.purpose || '',
    v.personToMeet || '',
    formatDateTime(v.checkInTime),
    formatDateTime(v.checkOutTime),
    calculateDuration(v.checkInTime, v.checkOutTime),
    v.status || '',
  ]);

  autoTable(doc, {
    head,
    body,
    startY: 28,
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: [27, 36, 48] },
    alternateRowStyles: { fillColor: [250, 248, 244] },
  });

  doc.save(filename);
}
