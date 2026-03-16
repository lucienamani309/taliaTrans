import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { StatCard } from '../../components/dashboard/StatCard';
import { ChartCard } from '../../components/dashboard/ChartCard';
import { useRevenueAnalytics } from '../../hooks/useRevenue';

const RevenuePage = () => {
  const { data, isLoading, isError } = useRevenueAnalytics();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-50">Revenue & Payments</h1>
        <p className="text-sm text-slate-400">Financial performance, commissions, and payment records.</p>
      </div>

      {isError && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          Unable to load revenue analytics. Please refresh the page.
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Total platform revenue"
          value={
            isLoading || !data ? '—' : `${data.kpis.totalPlatformRevenue.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF`
          }
          helper="Gross revenue (all time)"
        />
        <StatCard
          label="Total commission"
          value={
            isLoading || !data ? '—' : `${data.kpis.totalCommission.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF`
          }
          helper="TALIA TRANS earnings"
        />
        <StatCard
          label="Commission per trip"
          value={
            isLoading || !data
              ? '—'
              : `${Math.round(data.kpis.totalCommission / Math.max(1, data.kpis.totalTrips)).toLocaleString()} CDF`
          }
          helper="Average commission"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard title="Revenue growth" subtitle="Revenue per day (last 14 days)">
            {isLoading || !data ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-500">Loading chart...</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.revenuePerDay}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    formatter={(v: number) => `${v.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF`}
                    contentStyle={{
                      backgroundColor: '#020617',
                      border: '1px solid #1e293b',
                      borderRadius: '0.75rem',
                      fontSize: '0.75rem'
                    }}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#22d3ee" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </ChartCard>
        </div>

        <ChartCard title="Revenue by city" subtitle="Distribution across operating cities">
          {isLoading || !data ? (
            <div className="flex h-full items-center justify-center text-xs text-slate-500">Loading chart...</div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.revenuePerCity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="city" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  formatter={(v: number) => `${v.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF`}
                  contentStyle={{
                    backgroundColor: '#020617',
                    border: '1px solid #1e293b',
                    borderRadius: '0.75rem',
                    fontSize: '0.75rem'
                  }}
                />
                <Bar dataKey="revenue" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </ChartCard>
      </div>

      <ChartCard title="Trips vs revenue" subtitle="Daily trips volume compared to revenue">
        {isLoading || !data ? (
          <div className="flex h-full items-center justify-center text-xs text-slate-500">Loading chart...</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.revenuePerDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
              <YAxis yAxisId="left" stroke="#64748b" fontSize={11} />
              <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#020617',
                  border: '1px solid #1e293b',
                  borderRadius: '0.75rem',
                  fontSize: '0.75rem'
                }}
              />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="trips" name="Trips" stroke="#a855f7" strokeWidth={2} dot={false} />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#22d3ee"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </ChartCard>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <h2 className="text-sm font-semibold text-slate-100">Financial transactions</h2>
        <p className="text-xs text-slate-400">Payments with commission and driver earnings.</p>

        <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40">
          <table className="min-w-full divide-y divide-slate-800 text-sm">
            <thead className="bg-slate-950/70">
              <tr>
                <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">Trip ID</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">Rider</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">Driver</th>
                <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">Amount paid</th>
                <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">Commission</th>
                <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">Driver earnings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {isLoading || !data ? (
                <tr>
                  <td colSpan={6} className="px-3 py-5 text-center text-xs text-slate-500">
                    Loading transactions...
                  </td>
                </tr>
              ) : (
                data.transactions.slice(0, 25).map((t) => (
                  <tr key={t.id} className="hover:bg-slate-900/60">
                    <td className="px-3 py-2 align-top text-xs text-slate-100">
                      <div className="font-medium">{t.tripId}</div>
                      <div className="text-[11px] text-slate-500">{new Date(t.date).toLocaleString()} • {t.city}</div>
                    </td>
                    <td className="px-3 py-2 align-top text-xs text-slate-300">{t.rider}</td>
                    <td className="px-3 py-2 align-top text-xs text-slate-300">{t.driver}</td>
                    <td className="px-3 py-2 align-top text-right text-xs font-semibold text-slate-100">
                      {t.amountPaid.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
                    </td>
                    <td className="px-3 py-2 align-top text-right text-xs font-semibold text-slate-100">
                      {t.commission.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
                      <div className="text-[11px] font-normal text-slate-500">{(t.commissionRate * 100).toFixed(0)}%</div>
                    </td>
                    <td className="px-3 py-2 align-top text-right text-xs font-semibold text-slate-100">
                      {t.driverEarnings.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-slate-500">Showing latest 25 transactions.</p>
      </div>
    </div>
  );
};

export default RevenuePage;

