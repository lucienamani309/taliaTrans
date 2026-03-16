import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useRiders } from '../../hooks/useRiders';
import { RiderStatusBadge } from '../../components/riders/RiderStatusBadge';
import { RiderActionsMenu } from '../../components/riders/RiderActionsMenu';
import type { Rider } from '../../types/rider';

const filterRiders = (riders: Rider[], search: string, city: string) => {
  const term = search.trim().toLowerCase();
  return riders.filter((rider) => {
    const matchesCity = city ? rider.city === city : true;
    const matchesSearch = term
      ? rider.name.toLowerCase().includes(term) || rider.phone.toLowerCase().includes(term)
      : true;
    return matchesCity && matchesSearch;
  });
};

const RidersListPage = () => {
  const { data, isLoading, isError } = useRiders();
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');

  const filtered = useMemo(() => {
    if (!data) return [];
    return filterRiders(data, search, city);
  }, [data, search, city]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-50">Riders</h1>
          <p className="text-sm text-slate-400">Manage TALIA TRANS customers and their activity.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <input
            type="text"
            placeholder="Search by name or phone..."
            className="w-48 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">All cities</option>
            <option value="Goma">Goma</option>
            <option value="Bukavu">Bukavu</option>
            <option value="Butembo">Butembo</option>
            <option value="Uvira">Uvira</option>
          </select>
        </div>
      </div>

      {isError && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          Unable to load riders list. Please refresh the page.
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
                Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                Trips
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total spent
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-950/40">
            {isLoading || !data ? (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-xs text-slate-500">
                  Loading riders...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-xs text-slate-500">
                  No riders match the current filters.
                </td>
              </tr>
            ) : (
              filtered.map((rider) => (
                <tr key={rider.id} className="hover:bg-slate-900/60">
                  <td className="px-4 py-3 align-middle text-xs text-slate-300">
                    <Link to={`/riders/${rider.id}`} className="font-medium text-primary-300 hover:text-primary-200">
                      {rider.id}
                    </Link>
                  </td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-100">{rider.name}</td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-300">{rider.phone}</td>
                  <td className="px-4 py-3 align-middle text-xs text-slate-300">{rider.city}</td>
                  <td className="px-4 py-3 align-middle">
                    <RiderStatusBadge status={rider.status} />
                  </td>
                  <td className="px-4 py-3 align-middle text-right text-xs text-slate-100">
                    {rider.totalTrips.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 align-middle text-right text-xs text-slate-100">
                    {rider.totalSpent.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
                  </td>
                  <td className="px-4 py-3 align-middle text-right text-xs text-slate-100">
                    <RiderActionsMenu rider={rider} />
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

export default RidersListPage;

