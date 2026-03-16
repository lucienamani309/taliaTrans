import type { RiderStatus } from '../../types/rider';

interface Props {
  status: RiderStatus;
}

const STATUS_CONFIG: Record<
  RiderStatus,
  {
    label: string;
    className: string;
  }
> = {
  active: {
    label: 'Active',
    className: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30'
  },
  suspended: {
    label: 'Suspended',
    className: 'bg-red-500/10 text-red-300 ring-red-500/30'
  }
};

export const RiderStatusBadge = ({ status }: Props) => {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${config.className}`}
    >
      {config.label}
    </span>
  );
};

