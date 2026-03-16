import { useParams } from 'react-router-dom';
import { useRider } from '../../hooks/useRiders';
import { RiderStatusBadge } from '../../components/riders/RiderStatusBadge';
import { RiderActionsMenu } from '../../components/riders/RiderActionsMenu';

const RiderProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: rider, isLoading, isError } = useRider(id ?? '');

  if (isLoading || !rider) {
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
        Unable to load rider profile.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-50">{rider.name}</h1>
          <p className="text-sm text-slate-400">
            {rider.city} • {rider.phone}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <RiderStatusBadge status={rider.status} />
          <RiderActionsMenu rider={rider} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:col-span-2">
          <h2 className="text-sm font-semibold text-slate-100">Profile</h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-300">
            <div>
              <dt className="text-slate-400">Rider ID</dt>
              <dd className="font-medium text-slate-100">{rider.id}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Phone</dt>
              <dd className="font-medium text-slate-100">{rider.phone}</dd>
            </div>
            <div>
              <dt className="text-slate-400">City</dt>
              <dd className="font-medium text-slate-100">{rider.city}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Status</dt>
              <dd className="font-medium text-slate-100">
                <RiderStatusBadge status={rider.status} />
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Rider stats</h2>
          <dl className="space-y-2 text-xs text-slate-300">
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Total trips</dt>
              <dd className="font-semibold text-slate-100">{rider.totalTrips.toLocaleString()}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Total spent</dt>
              <dd className="font-semibold text-slate-100">
                {rider.totalSpent.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Trip history</h2>
          <p className="text-xs text-slate-400">Recent trips requested by this rider.</p>
          <div className="mt-2 max-h-64 overflow-auto rounded-lg border border-slate-800 bg-slate-950/40 text-xs">
            <table className="min-w-full divide-y divide-slate-800">
              <thead className="bg-slate-950/80">
                <tr>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Trip
                  </th>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Date
                  </th>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Route
                  </th>
                  <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {rider.trips.map((trip) => (
                  <tr key={trip.id} className="hover:bg-slate-900/60">
                    <td className="px-3 py-2 align-top text-[11px] text-slate-300">{trip.id}</td>
                    <td className="px-3 py-2 align-top text-[11px] text-slate-300">{trip.date}</td>
                    <td className="px-3 py-2 align-top text-[11px] text-slate-300">
                      {trip.origin} → {trip.destination}
                      <div className="text-[10px] text-slate-500">{trip.driverName}</div>
                    </td>
                    <td className="px-3 py-2 align-top text-right text-[11px] text-slate-100">
                      {trip.price.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Payments history</h2>
          <p className="text-xs text-slate-400">Recent payments made by this rider.</p>
          <div className="mt-2 max-h-64 overflow-auto rounded-lg border border-slate-800 bg-slate-950/40 text-xs">
            <table className="min-w-full divide-y divide-slate-800">
              <thead className="bg-slate-950/80">
                <tr>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Payment
                  </th>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Date
                  </th>
                  <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Amount
                  </th>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Method
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {rider.payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-slate-900/60">
                    <td className="px-3 py-2 align-top text-[11px] text-slate-300">{payment.id}</td>
                    <td className="px-3 py-2 align-top text-[11px] text-slate-300">{payment.date}</td>
                    <td className="px-3 py-2 align-top text-right text-[11px] text-slate-100">
                      {payment.amount.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
                    </td>
                    <td className="px-3 py-2 align-top text-[11px] text-slate-300">
                      {payment.method === 'mobile_money'
                        ? 'Mobile money'
                        : payment.method === 'card'
                          ? 'Card'
                          : 'Cash'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <h2 className="text-sm font-semibold text-slate-100">Ratings given</h2>
        <p className="text-xs text-slate-400">Feedback this rider has given to drivers.</p>
        <div className="mt-2 max-h-64 overflow-auto rounded-lg border border-slate-800 bg-slate-950/40 text-xs">
          <table className="min-w-full divide-y divide-slate-800">
            <thead className="bg-slate-950/80">
              <tr>
                <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Date
                </th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Driver
                </th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Rating
                </th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Comment
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {rider.ratings.map((rating) => (
                <tr key={rating.id} className="hover:bg-slate-900/60">
                  <td className="px-3 py-2 align-top text-[11px] text-slate-300">{rating.date}</td>
                  <td className="px-3 py-2 align-top text-[11px] text-slate-300">{rating.driverName}</td>
                  <td className="px-3 py-2 align-top text-[11px] text-slate-100">{rating.score.toFixed(1)}</td>
                  <td className="px-3 py-2 align-top text-[11px] text-slate-300">
                    {rating.comment ?? <span className="text-slate-500">No comment</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RiderProfilePage;

