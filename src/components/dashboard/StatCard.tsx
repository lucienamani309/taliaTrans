import { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  icon?: ReactNode;
}

export const StatCard = ({ label, value, helper, icon }: StatCardProps) => {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm shadow-slate-950/40">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">{label}</p>
        <p className="mt-2 text-2xl font-semibold text-slate-50">{value}</p>
        {helper && <p className="mt-1 text-xs text-slate-400">{helper}</p>}
      </div>
      {icon && <div className="ml-4 text-primary-400">{icon}</div>}
    </div>
  );
};

