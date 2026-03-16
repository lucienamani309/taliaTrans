import type { TripTimelineEvent, TripTimelineStep } from '../../types/trip';

interface Props {
  events: TripTimelineEvent[];
}

const ALL_STEPS: { step: TripTimelineStep; label: string }[] = [
  { step: 'requested', label: 'Requested' },
  { step: 'driver_assigned', label: 'Driver assigned' },
  { step: 'driver_arriving', label: 'Driver arriving' },
  { step: 'trip_started', label: 'Trip started' },
  { step: 'trip_completed', label: 'Trip completed' }
];

export const TripTimeline = ({ events }: Props) => {
  const done = new Set(events.map((e) => e.step));
  const atByStep = new Map(events.map((e) => [e.step, e.at]));

  return (
    <ol className="space-y-3">
      {ALL_STEPS.map((s, idx) => {
        const isDone = done.has(s.step);
        const isLast = idx === ALL_STEPS.length - 1;
        const at = atByStep.get(s.step);

        return (
          <li key={s.step} className="relative pl-8">
            {!isLast && <span className="absolute left-[11px] top-5 h-full w-px bg-slate-800" />}
            <span
              className={`absolute left-0 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full ring-1 ring-inset ${
                isDone ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30' : 'bg-slate-900 text-slate-400 ring-slate-800'
              }`}
            >
              {isDone ? '✓' : idx + 1}
            </span>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className={`text-xs font-semibold ${isDone ? 'text-slate-100' : 'text-slate-400'}`}>{s.label}</div>
                {at && <div className="text-[11px] text-slate-500">{new Date(at).toLocaleString()}</div>}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

