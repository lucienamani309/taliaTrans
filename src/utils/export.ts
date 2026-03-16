import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import type { ReportColumn, ReportRow } from '../types/reports';

export function exportReportToExcel(params: { title: string; columns: ReportColumn[]; rows: ReportRow[] }) {
  const { title, columns, rows } = params;
  const data = rows.map((r) => {
    const out: Record<string, unknown> = {};
    columns.forEach((c) => {
      out[c.label] = r[c.key] ?? '';
    });
    return out;
  });

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Report');
  XLSX.writeFile(wb, `${sanitizeFilename(title)}.xlsx`);
}

export function exportReportToPdf(params: { title: string; generatedAt: string; columns: ReportColumn[]; rows: ReportRow[] }) {
  const { title, generatedAt, columns, rows } = params;

  const doc = new jsPDF({ orientation: 'landscape' });
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFontSize(14);
  doc.text(title, 14, 14);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date(generatedAt).toLocaleString()}`, 14, 20);

  let y = 30;
  const colWidth = Math.max(20, (pageWidth - 28) / Math.max(1, columns.length));

  doc.setFontSize(9);
  columns.forEach((c, idx) => {
    doc.text(String(c.label), 14 + idx * colWidth, y);
  });
  y += 6;
  doc.line(14, y, pageWidth - 14, y);
  y += 4;

  const maxRows = 40; // keep it simple; production apps usually use jsPDF-AutoTable
  rows.slice(0, maxRows).forEach((r) => {
    columns.forEach((c, idx) => {
      const v = r[c.key];
      const text = v === null || v === undefined ? '' : String(v);
      doc.text(text.slice(0, 24), 14 + idx * colWidth, y);
    });
    y += 6;
    if (y > 190) {
      doc.addPage();
      y = 20;
    }
  });

  doc.save(`${sanitizeFilename(title)}.pdf`);
}

function sanitizeFilename(name: string) {
  return name.replace(/[\\/:*?"<>|]+/g, '-').trim();
}

