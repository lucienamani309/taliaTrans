import {
  Line,
  LineChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { useDashboardStats, useDashboardCharts } from '../../hooks/useDashboard';
import { StatCard } from '../../components/dashboard/StatCard';
import { ChartCard } from '../../components/dashboard/ChartCard';

const DashboardPage = () => {
  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError
  } = useDashboardStats();

  const {
    data: charts,
    isLoading: chartsLoading,
    isError: chartsError
  } = useDashboardCharts();

  const isLoading = statsLoading || chartsLoading;
  const hasError = statsError || chartsError;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-50">Operational overview</h1>
        <p className="text-sm text-slate-400">Live performance of TALIA TRANS across Goma, Bukavu, Butembo and Uvira.</p>
      </div>

      {hasError && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          Unable to load dashboard data. Please refresh the page.
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-5">
        <StatCard
          label="Total trips today"
          value={statsLoading || !stats ? '—' : stats.totalTripsToday.toLocaleString()}
          helper="Completed and in-progress trips"
        />
        <StatCard
          label="Active drivers"
          value={statsLoading || !stats ? '—' : stats.activeDrivers.toLocaleString()}
          helper="Online within last 15 minutes"
        />
        <StatCard
          label="Total riders"
          value={statsLoading || !stats ? '—' : stats.totalRiders.toLocaleString()}
          helper="Registered customers"
        />
        <StatCard
          label="Revenue today"
          value={
            statsLoading || !stats ? '—' : `${stats.revenueToday.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF`
          }
          helper="Gross trip revenue"
        />
        <StatCard
          label="Tokens sold today"
          value={statsLoading || !stats ? '—' : stats.tokensSoldToday.toLocaleString()}
          helper="Driver tokens credited"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard title="Trips per day" subtitle="Ride volume across all operating cities (last 7 days)">
            {chartsLoading || !charts ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-500">Loading chart...</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={charts.tripsPerDay}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#020617',
                      border: '1px solid #1e293b',
                      borderRadius: '0.75rem',
                      fontSize: '0.75rem'
                    }}
                  />
                  <Line type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </ChartCard>
        </div>

        <div className="space-y-4">
          <ChartCard title="Revenue per day" subtitle="Gross revenue (last 7 days)">
            {chartsLoading || !charts ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-500">Loading chart...</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.revenuePerDay}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    formatter={(value: number) =>
                      `${value.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF`
                    }
                    contentStyle={{
                      backgroundColor: '#020617',
                      border: '1px solid #1e293b',
                      borderRadius: '0.75rem',
                      fontSize: '0.75rem'
                    }}
                  />
                  <Bar dataKey="value" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </ChartCard>

          <ChartCard title="New users" subtitle="Riders joining the platform (last 7 days)">
            {chartsLoading || !charts ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-500">Loading chart...</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={charts.newUsersPerDay}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#020617',
                      border: '1px solid #1e293b',
                      borderRadius: '0.75rem',
                      fontSize: '0.75rem'
                    }}
                  />
                  <Line type="monotone" dataKey="value" stroke="#a855f7" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </ChartCard>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

