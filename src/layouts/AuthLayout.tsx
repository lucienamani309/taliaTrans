import { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

export const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900/80 p-8 shadow-xl shadow-slate-900/40 ring-1 ring-slate-800">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">TALIA TRANS Admin</h1>
          <p className="mt-1 text-sm text-slate-400">Secure access for administrators and operators</p>
        </div>
        {children}
      </div>
    </div>
  );
};

