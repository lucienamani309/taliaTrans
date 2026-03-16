import type { TripStatus } from '../../types/trip';

interface Props {
  status: TripStatus;
}

const STATUS_CONFIG: Record<
  TripStatus,
  {
    label: string;
    className: string;
  }
> = {
  pending: { label: 'Pending', className: 'bg-amber-500/10 text-amber-300 ring-amber-500/30' },
  assigned: { label: 'Assigned', className: 'bg-sky-500/10 text-sky-300 ring-sky-500/30' },
  in_progress: { label: 'In progress', className: 'bg-indigo-500/10 text-indigo-300 ring-indigo-500/30' },
  completed: { label: 'Completed', className: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30' },
  cancelled: { label: 'Cancelled', className: 'bg-red-500/10 text-red-300 ring-red-500/30' }
};

export const TripStatusBadge = ({ status }: Props) => {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${config.className}`}
    >
      {config.label}
    </span>
  );
};

