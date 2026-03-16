import { useMemo, useState } from 'react';
import { StatCard } from '../../components/dashboard/StatCard';
import { useDrivers } from '../../hooks/useDrivers';
import { useReport } from '../../hooks/useReports';
import type { ReportType, ReportsFilters } from '../../types/reports';
import { exportReportToExcel, exportReportToPdf } from '../../utils/export';

const ReportsPage = () => {
  const { data: drivers } = useDrivers();

  const [reportType, setReportType] = useState<ReportType>('daily');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [city, setCity] = useState<ReportsFilters['city']>('');
  const [driverId, setDriverId] = useState<string>('');
  const [runKey, setRunKey] = useState(0);

  const filters: ReportsFilters = useMemo(
    () => ({
      reportType,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
      city: city || undefined,
      driverId: driverId || undefined
    }),
    [reportType, dateFrom, dateTo, city, driverId]
  );

  const { data: report, isLoading, isError } = useReport(filters, runKey > 0);

  const totals = useMemo(() => {
    if (!report) return { rows: 0, revenue: 0, commission: 0 };
    const rows = report.rows.length;
    const revenue = report.rows.reduce((s, r) => s + (Number(r.revenue) || 0), 0);
    const commission = report.rows.reduce((s, r) => s + (Number(r.commission) || 0), 0);
    return { rows, revenue, commission };
  }, [report]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-50">Reports</h1>
          <p className="text-sm text-slate-400">Generate operational and financial reports, then export to PDF or Excel.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRunKey((k) => k + 1)}
            className="rounded-lg bg-primary-600 px-3 py-2 text-xs font-semibold text-white hover:bg-primary-500"
          >
            Generate report
          </button>
          <button
            type="button"
            disabled={!report}
            onClick={() => {
              if (!report) return;
              exportReportToPdf({
                title: report.title,
                generatedAt: report.generatedAt,
                columns: report.columns,
                rows: report.rows
              });
            }}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800 disabled:opacity-50"
          >
            Export PDF
          </button>
          <button
            type="button"
            disabled={!report}
            onClick={() => {
              if (!report) return;
              exportReportToExcel({
                title: report.title,
                columns: report.columns,
                rows: report.rows
              });
            }}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800 disabled:opacity-50"
          >
            Export Excel
          </button>
        </div>
      </div>

      <div className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:grid-cols-5">
        <div>
          <label className="mb-1 block text-[11px] text-slate-500">Report type</label>
          <select
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            value={reportType}
            onChange={(e) => setReportType(e.target.value as ReportType)}
          >
            <option value="daily">Daily report</option>
            <option value="weekly">Weekly report</option>
            <option value="monthly">Monthly report</option>
            <option value="drivers">Drivers report</option>
            <option value="revenue">Revenue report</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] text-slate-500">Date from</label>
          <input
            type="date"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
          />
        </div>

        <div>
          <label className="mb-1 block text-[11px] text-slate-500">Date to</label>
          <input
            type="date"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
          />
        </div>

        <div>
          <label className="mb-1 block text-[11px] text-slate-500">City</label>
          <select
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            value={city}
            onChange={(e) => setCity(e.target.value as ReportsFilters['city'])}
          >
            <option value="">All cities</option>
            <option value="Goma">Goma</option>
            <option value="Bukavu">Bukavu</option>
            <option value="Butembo">Butembo</option>
            <option value="Uvira">Uvira</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] text-slate-500">Driver</label>
          <select
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            value={driverId}
            onChange={(e) => setDriverId(e.target.value)}
          >
            <option value="">All drivers</option>
            {(drivers ?? []).map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.id})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Rows" value={report ? totals.rows.toLocaleString() : '—'} helper="Generated records" />
        <StatCard
          label="Revenue (sum)"
          value={report ? `${totals.revenue.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF` : '—'}
          helper="When applicable"
        />
        <StatCard
          label="Commission (sum)"
          value={report ? `${totals.commission.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF` : '—'}
          helper="When applicable"
        />
      </div>

      {isError && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          Unable to generate report. Please try again.
        </div>
      )}

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">{report?.title ?? 'Report output'}</h2>
            <p className="text-xs text-slate-400">
              {report ? `Generated ${new Date(report.generatedAt).toLocaleString()}` : 'Generate a report to see results.'}
            </p>
          </div>
          {isLoading && <div className="text-xs text-slate-500">Generating…</div>}
        </div>

        <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40">
          <table className="min-w-full divide-y divide-slate-800 text-sm">
            <thead className="bg-slate-950/70">
              <tr>
                {(report?.columns ?? []).map((c) => (
                  <th
                    key={c.key}
                    className={`px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 ${
                      c.align === 'right' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {!report ? (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-xs text-slate-500">
                    No report generated yet.
                  </td>
                </tr>
              ) : report.rows.length === 0 ? (
                <tr>
                  <td colSpan={report.columns.length} className="px-3 py-6 text-center text-xs text-slate-500">
                    No rows for the selected filters.
                  </td>
                </tr>
              ) : (
                report.rows.slice(0, 50).map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/60">
                    {report.columns.map((c) => (
                      <td
                        key={c.key}
                        className={`px-3 py-2 align-top text-xs ${
                          c.align === 'right' ? 'text-right text-slate-100' : 'text-left text-slate-300'
                        }`}
                      >
                        {row[c.key] ?? '—'}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {report && <p className="mt-2 text-[11px] text-slate-500">Showing first 50 rows in UI.</p>}
      </div>
    </div>
  );
};

export default ReportsPage;

