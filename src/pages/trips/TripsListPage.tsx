import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTrips } from '../../hooks/useTrips';
import type { TripStatus } from '../../types/trip';
import { TripStatusBadge } from '../../components/trips/TripStatusBadge';

const PAGE_SIZE = 10;

const TripsListPage = () => {
  const [page, setPage] = useState(1);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [city, setCity] = useState('');
  const [status, setStatus] = useState<TripStatus | ''>('');
  const [driver, setDriver] = useState('');

  const query = useMemo(
    () => ({
      page,
      pageSize: PAGE_SIZE,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
      city: city || undefined,
      status: status || undefined,
      driver: driver || undefined
    }),
    [page, dateFrom, dateTo, city, status, driver]
  );

  const { data, isLoading, isError, isFetching } = useTrips(query);

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  const canPrev = page > 1;
  const canNext = page < totalPages;

  const resetToFirstPage = () => setPage(1);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-50">Trips</h1>
          <p className="text-sm text-slate-400">Review and monitor trips across all cities.</p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <div>
            <label className="mb-1 block text-[11px] text-slate-500">From</label>
            <input
              type="date"
              className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              value={dateFrom}
              onChange={(e) => {
                setDateFrom(e.target.value);
                resetToFirstPage();
              }}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-slate-500">To</label>
            <input
              type="date"
              className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              value={dateTo}
              onChange={(e) => {
                setDateTo(e.target.value);
                resetToFirstPage();
              }}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-slate-500">City</label>
            <select
              className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                resetToFirstPage();
              }}
            >
              <option value="">All</option>
              <option value="Goma">Goma</option>
              <option value="Bukavu">Bukavu</option>
              <option value="Butembo">Butembo</option>
              <option value="Uvira">Uvira</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-slate-500">Status</label>
            <select
              className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value as TripStatus | '');
                resetToFirstPage();
              }}
            >
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="assigned">Assigned</option>
              <option value="in_progress">In progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-slate-500">Driver</label>
            <input
              type="text"
              placeholder="Name or ID"
              className="w-44 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              value={driver}
              onChange={(e) => {
                setDriver(e.target.value);
                resetToFirstPage();
              }}
            />
          </div>
        </div>
      </div>

      {isError && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          Unable to load trips list. Please refresh the page.
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60 shadow-sm shadow-slate-950/40">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2 text-xs text-slate-400">
          <div>
            {data ? (
              <>
                Showing <span className="text-slate-200">{data.items.length}</span> of{' '}
                <span className="text-slate-200">{data.total}</span> trips
              </>
            ) : (
              '—'
            )}
          </div>
          {isFetching && <div className="text-[11px] text-slate-500">Updating…</div>}
        </div>

        <table className="min-w-full divide-y divide-slate-800 text-sm">
          <thead className="bg-slate-950/80">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                Trip ID
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                Rider
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                Driver
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                Distance
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                Price
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">City</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-950/40">
            {isLoading || !data ? (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-xs text-slate-500">
                  Loading trips...
                </td>
              </tr>
            ) : data.items.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-xs text-slate-500">
                  No trips match the current filters.
                </td>
              </tr>
            ) : (
              data.items.map((trip) => (
                <tr key={trip.id} className="hover:bg-slate-900/60">
                  <td className="px-4 py-3 align-middle text-xs text-slate-300">
                    <Link to={`/trips/${trip.id}`} className="font-medium text-primary-300 hover:text-primary-200">
                      {trip.id}
                    </Link>
                  </td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-100">
                    {trip.rider.name}
                    <div className="text-[11px] text-slate-500">{trip.rider.phone}</div>
                  </td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-100">
                    {trip.driver ? (
                      <>
                        {trip.driver.name}
                        <div className="text-[11px] text-slate-500">{trip.driver.id}</div>
                      </>
                    ) : (
                      <span className="text-slate-500">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 align-middle text-right text-xs text-slate-100">{trip.distanceKm} km</td>
                  <td className="px-4 py-3 align-middle text-right text-xs text-slate-100">
                    {trip.price.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
                  </td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-300">{trip.city}</td>
                  <td className="px-4 py-3 align-middle">
                    <TripStatusBadge status={trip.status} />
                  </td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-300">
                    {new Date(trip.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="flex items-center justify-between border-t border-slate-800 px-4 py-3 text-xs">
          <div className="text-slate-400">
            Page <span className="text-slate-200">{page}</span> of <span className="text-slate-200">{totalPages}</span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!canPrev}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-medium text-slate-200 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={!canNext}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-medium text-slate-200 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripsListPage;

