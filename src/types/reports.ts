export type ReportType = 'daily' | 'weekly' | 'monthly' | 'drivers' | 'revenue';

export interface ReportsFilters {
  reportType: ReportType;
  dateFrom?: string; // YYYY-MM-DD
  dateTo?: string; // YYYY-MM-DD
  city?: 'Goma' | 'Bukavu' | 'Butembo' | 'Uvira' | '';
  driverId?: string | '';
}

export interface ReportColumn {
  key: string;
  label: string;
  align?: 'left' | 'right';
}

export type ReportRow = Record<string, string | number | null | undefined>;

export interface ReportResult {
  title: string;
  generatedAt: string; // ISO
  columns: ReportColumn[];
  rows: ReportRow[];
}

