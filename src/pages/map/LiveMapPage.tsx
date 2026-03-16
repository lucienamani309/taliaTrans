import { useMemo, useState } from 'react';
import { LiveMap } from '../../components/map/LiveMap';
import { useLiveMapSnapshot } from '../../hooks/useLiveMap';

const LiveMapPage = () => {
  const { data, isLoading, isError, isFetching } = useLiveMapSnapshot();
  const [city, setCity] = useState<'all' | 'Goma' | 'Bukavu' | 'Butembo' | 'Uvira'>('all');

  const drivers = data?.drivers ?? [];
  const trips = useMemo(() => {
    if (!data) return [];
    return city === 'all' ? data.trips : data.trips.filter((t) => t.city === city);
  }, [data, city]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-50">Live Map Monitoring</h1>
          <p className="text-sm text-slate-400">Track active drivers and ongoing trips in real time.</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="text-slate-500">{isFetching ? 'Updating…' : 'Live'}</div>
          <select
            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            value={city}
            onChange={(e) => setCity(e.target.value as typeof city)}
          >
            <option value="all">All cities</option>
            <option value="Goma">Goma</option>
            <option value="Bukavu">Bukavu</option>
            <option value="Butembo">Butembo</option>
            <option value="Uvira">Uvira</option>
          </select>
        </div>
      </div>

      {isError && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          Unable to load live map data. Please refresh the page.
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <div className="h-[70vh] min-h-[520px]">
            {isLoading ? (
              <div className="flex h-full items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/40 text-xs text-slate-500">
                Loading map...
              </div>
            ) : (
              <LiveMap drivers={drivers} trips={trips} focusCity={city} />
            )}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active drivers</div>
            <div className="mt-2 text-2xl font-semibold text-slate-50">
              {drivers.filter((d) => d.status !== 'offline' && (city === 'all' || d.city === city)).length}
            </div>
            <div className="mt-1 text-xs text-slate-500">Updated every 5 seconds (simulated)</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Ongoing trips</div>
            <div className="mt-2 text-2xl font-semibold text-slate-50">{trips.length}</div>
            <div className="mt-3 space-y-2 text-xs">
              {trips.length === 0 ? (
                <div className="text-slate-500">No active trips for this filter.</div>
              ) : (
                trips.slice(0, 6).map((t) => (
                  <div key={t.id} className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
                    <div className="font-semibold text-slate-100">{t.id}</div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      Driver: <span className="text-slate-200">{t.driverName}</span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Rider: <span className="text-slate-200">{t.riderName}</span>
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">{t.city}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default LiveMapPage;

