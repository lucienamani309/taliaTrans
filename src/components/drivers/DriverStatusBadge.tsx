import type { DriverStatus } from '../../types/driver';

interface Props {
  status: DriverStatus;
}

const STATUS_CONFIG: Record<
  DriverStatus,
  {
    label: string;
    className: string;
  }
> = {
  pending: {
    label: 'Pending',
    className: 'bg-amber-500/10 text-amber-300 ring-amber-500/30'
  },
  active: {
    label: 'Active',
    className: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30'
  },
  suspended: {
    label: 'Suspended',
    className: 'bg-red-500/10 text-red-300 ring-red-500/30'
  }
};

export const DriverStatusBadge = ({ status }: Props) => {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${config.className}`}
    >
      {config.label}
    </span>
  );
};

