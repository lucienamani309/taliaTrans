import { useParams } from 'react-router-dom';
import { useDriver } from '../../hooks/useDrivers';
import { DriverStatusBadge } from '../../components/drivers/DriverStatusBadge';
import { DriverActionsMenu } from '../../components/drivers/DriverActionsMenu';

const DriverProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: driver, isLoading, isError } = useDriver(id ?? '');

  if (isLoading || !driver) {
    return (
      <div className="space-y-4">
        <div className="h-6 w-40 animate-pulse rounded bg-slate-800" />
        <div className="h-40 animate-pulse rounded-2xl bg-slate-900/70" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
        Unable to load driver profile.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-50">{driver.name}</h1>
          <p className="text-sm text-slate-400">
            {driver.city} • {driver.vehicleType}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <DriverStatusBadge status={driver.status} />
          <DriverActionsMenu driver={driver} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:col-span-2">
          <h2 className="text-sm font-semibold text-slate-100">Personal info</h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-300">
            <div>
              <dt className="text-slate-400">Driver ID</dt>
              <dd className="font-medium text-slate-100">{driver.id}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Phone</dt>
              <dd className="font-medium text-slate-100">{driver.phone}</dd>
            </div>
            <div>
              <dt className="text-slate-400">City</dt>
              <dd className="font-medium text-slate-100">{driver.city}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Vehicle</dt>
              <dd className="font-medium text-slate-100">{driver.vehicleType}</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Driver stats</h2>
          <dl className="space-y-2 text-xs text-slate-300">
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Total trips</dt>
              <dd className="font-semibold text-slate-100">{driver.stats.totalTrips.toLocaleString()}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Total earnings</dt>
              <dd className="font-semibold text-slate-100">
                {driver.stats.totalEarnings.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Average rating</dt>
              <dd className="font-semibold text-slate-100">{driver.stats.averageRating.toFixed(2)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Documents</h2>
          <p className="text-xs text-slate-400">Review driver compliance documents before approval or reactivation.</p>
          <ul className="mt-2 space-y-2 text-xs text-slate-300">
            {driver.documents.map((doc) => (
              <li
                key={doc.id}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2"
              >
                <div>
                  <p className="font-medium text-slate-100">{doc.name}</p>
                  <p className="text-[11px] text-slate-500">Uploaded {doc.uploadedAt}</p>
                </div>
                <button
                  type="button"
                  className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 hover:bg-slate-800"
                  onClick={() => {
                    // In a real app this would open the document in a viewer.
                    window.open(doc.url, '_blank');
                  }}
                >
                  View
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Recent trips</h2>
          <p className="text-xs text-slate-400">
            Trip history integration will show latest rides, distances, and earnings for this driver.
          </p>
          <div className="mt-2 h-32 rounded-lg border border-dashed border-slate-800 bg-slate-950/40 text-xs text-slate-500">
            <div className="flex h-full items-center justify-center px-4 text-center">
              Trip history mock placeholder. Connect to trips API to show last completed rides.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverProfilePage;

