import { Link } from 'react-router-dom';
import { useDrivers } from '../../hooks/useDrivers';
import { DriverStatusBadge } from '../../components/drivers/DriverStatusBadge';
import { DriverActionsMenu } from '../../components/drivers/DriverActionsMenu';

const DriversListPage = () => {
  const { data, isLoading, isError } = useDrivers();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-slate-50">Drivers</h1>
          <p className="text-sm text-slate-400">Manage TALIA TRANS drivers across all cities.</p>
        </div>
      </div>

      {isError && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          Unable to load drivers list. Please refresh the page.
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60 shadow-sm shadow-slate-950/40">
        <table className="min-w-full divide-y divide-slate-800 text-sm">
          <thead className="bg-slate-950/80">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                Phone
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">City</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                Vehicle
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                Tokens
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                Trips
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                Rating
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-950/40">
            {isLoading || !data ? (
              <tr>
                <td colSpan={10} className="px-4 py-6 text-center text-xs text-slate-500">
                  Loading drivers...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-4 py-6 text-center text-xs text-slate-500">
                  No drivers found.
                </td>
              </tr>
            ) : (
              data.map((driver) => (
                <tr key={driver.id} className="hover:bg-slate-900/60">
                  <td className="px-4 py-3 align-middle text-xs text-slate-300">
                    <Link to={`/drivers/${driver.id}`} className="font-medium text-primary-300 hover:text-primary-200">
                      {driver.id}
                    </Link>
                  </td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-100">{driver.name}</td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-300">{driver.phone}</td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-300">{driver.city}</td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-300">{driver.vehicleType}</td>
                  <td className="px-4 py-3 align-middle">
                    <DriverStatusBadge status={driver.status} />
                  </td>
                  <td className="px-4 py-3 align-middle text-right text-xs text-slate-100">
                    {driver.tokensBalance.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 align-middle text-right text-xs text-slate-100">
                    {driver.totalTrips.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 align-middle text-right text-xs text-slate-100">
                    {driver.averageRating.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 align-middle text-right text-xs text-slate-100">
                    <DriverActionsMenu driver={driver} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DriversListPage;

