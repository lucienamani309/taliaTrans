import { useParams } from 'react-router-dom';
import { useTrip } from '../../hooks/useTrips';
import { TripStatusBadge } from '../../components/trips/TripStatusBadge';
import { TripTimeline } from '../../components/trips/TripTimeline';
import { RouteMap } from '../../components/map/RouteMap';

const TripDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: trip, isLoading, isError } = useTrip(id ?? '');

  if (isLoading || !trip) {
    return (
      <div className="space-y-4">
        <div className="h-6 w-48 animate-pulse rounded bg-slate-800" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-900/70" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
        Unable to load trip details.
      </div>
    );
  }

  const paymentMethodLabel =
    trip.payment.method === 'mobile_money' ? 'Mobile money' : trip.payment.method === 'card' ? 'Card' : 'Cash';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-50">{trip.id}</h1>
          <p className="text-sm text-slate-400">
            {trip.city} • {new Date(trip.createdAt).toLocaleString()}
          </p>
        </div>
        <TripStatusBadge status={trip.status} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="text-sm font-semibold text-slate-100">Route</h2>
            <p className="mt-1 text-xs text-slate-400">Pickup → Destination with estimated path.</p>
            <div className="mt-3 h-72">
              <RouteMap pickup={trip.pickup.location} destination={trip.destination.location} route={trip.route} />
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Pickup</div>
                <div className="mt-1 text-xs text-slate-100">{trip.pickup.address}</div>
                <div className="mt-1 text-[11px] text-slate-500">
                  {trip.pickup.location.lat.toFixed(5)}, {trip.pickup.location.lng.toFixed(5)}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Destination</div>
                <div className="mt-1 text-xs text-slate-100">{trip.destination.address}</div>
                <div className="mt-1 text-[11px] text-slate-500">
                  {trip.destination.location.lat.toFixed(5)}, {trip.destination.location.lng.toFixed(5)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="text-sm font-semibold text-slate-100">Trip timeline</h2>
            <p className="mt-1 text-xs text-slate-400">Status progression for this trip.</p>
            <div className="mt-4">
              <TripTimeline events={trip.timeline} />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="text-sm font-semibold text-slate-100">Participants</h2>
            <div className="mt-3 space-y-3 text-xs">
              <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Rider</div>
                <div className="mt-1 font-semibold text-slate-100">{trip.rider.name}</div>
                <div className="text-[11px] text-slate-500">{trip.rider.phone}</div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Driver</div>
                {trip.driver ? (
                  <>
                    <div className="mt-1 font-semibold text-slate-100">{trip.driver.name}</div>
                    <div className="text-[11px] text-slate-500">
                      {trip.driver.id} • {trip.driver.vehicle}
                    </div>
                    <div className="text-[11px] text-slate-500">{trip.driver.phone}</div>
                  </>
                ) : (
                  <div className="mt-1 text-slate-500">Not assigned</div>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="text-sm font-semibold text-slate-100">Payment</h2>
            <div className="mt-3 space-y-2 text-xs text-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Method</span>
                <span className="font-semibold text-slate-100">{paymentMethodLabel}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Total amount</span>
                <span className="font-semibold text-slate-100">
                  {trip.payment.totalAmount.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">TALIA TRANS commission</span>
                <span className="font-semibold text-slate-100">
                  {trip.payment.commissionAmount.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF (
                  {(trip.payment.commissionRate * 100).toFixed(0)}%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Driver earnings</span>
                <span className="font-semibold text-slate-100">
                  {trip.payment.driverEarnings.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
                </span>
              </div>
              <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950/40 p-3">
                <div className="text-[11px] text-slate-500">Trip summary</div>
                <div className="mt-1 text-xs text-slate-100">
                  {trip.distanceKm} km • {trip.price.toLocaleString('en-US', { maximumFractionDigits: 0 })} CDF
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetailPage;

