import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { ROLE } from '../types/auth';
import { NotificationsDropdown } from '../components/notifications/NotificationsDropdown';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/drivers', label: 'Drivers' },
  { to: '/riders', label: 'Riders' },
  { to: '/trips', label: 'Trips' },
  { to: '/tokens', label: 'Tokens' },
  { to: '/revenue', label: 'Revenue' },
  { to: '/live-map', label: 'Live Map' },
  { to: '/reports', label: 'Reports' }
];

export const AppLayout = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <aside className="hidden w-64 flex-shrink-0 border-r border-slate-800 bg-slate-950/80 md:block">
        <div className="flex h-16 items-center border-b border-slate-800 px-6">
          <span className="text-lg font-semibold tracking-tight text-primary-400">TALIA TRANS</span>
        </div>
        <nav className="space-y-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block rounded-md px-3 py-2 text-sm font-medium ${
                  isActive ? 'bg-primary-500/10 text-primary-300' : 'text-slate-300 hover:bg-slate-800/80'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900/60 px-4 backdrop-blur md:px-6">
          <div className="flex items-center gap-2 md:hidden">
            <span className="text-lg font-semibold tracking-tight text-primary-400">TALIA TRANS</span>
          </div>
          <div className="flex flex-1 items-center justify-end gap-4">
            <NotificationsDropdown />
            <div className="text-right text-xs md:text-sm">
              <div className="font-medium text-slate-100">{user?.name}</div>
              <div className="text-slate-400 capitalize">{user?.role === ROLE.ADMIN ? 'Admin' : 'Operator'}</div>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
            >
              Logout
            </button>
          </div>
        </header>
        <main className="flex-1 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 px-4 py-6 md:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

