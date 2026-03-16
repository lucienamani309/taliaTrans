import { Fragment, useMemo } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { BellIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import { useAdminNotifications } from '../../hooks/useNotifications';
import { useNotificationsStore } from '../../store/notificationsStore';

function severityDot(sev: string) {
  if (sev === 'critical') return 'bg-red-500';
  if (sev === 'warning') return 'bg-amber-500';
  return 'bg-sky-500';
}

export const NotificationsDropdown = () => {
  const { data, isLoading } = useAdminNotifications();
  const notifications = data ?? [];

  const { readIds, markRead, markAllRead } = useNotificationsStore();

  const unreadCount = useMemo(() => {
    return notifications.filter((n) => !readIds[n.id]).length;
  }, [notifications, readIds]);

  const top = notifications.slice(0, 8);

  return (
    <Menu as="div" className="relative">
      <Menu.Button
        className="relative rounded-md border border-slate-700 bg-slate-900 p-2 text-slate-200 hover:bg-slate-800"
        aria-label="Notifications"
      >
        <BellIcon className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-semibold text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </Menu.Button>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="absolute right-0 mt-2 w-96 origin-top-right rounded-2xl border border-slate-800 bg-slate-950 shadow-xl shadow-black/60 focus:outline-none">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <div>
              <div className="text-sm font-semibold text-slate-100">Notifications</div>
              <div className="text-[11px] text-slate-500">Operational alerts for administrators</div>
            </div>
            <button
              type="button"
              onClick={() => markAllRead(notifications.map((n) => n.id))}
              className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-800"
            >
              Mark all read
            </button>
          </div>

          <div className="max-h-96 overflow-auto p-2">
            {isLoading ? (
              <div className="px-3 py-6 text-center text-xs text-slate-500">Loading notifications...</div>
            ) : top.length === 0 ? (
              <div className="px-3 py-6 text-center text-xs text-slate-500">No notifications.</div>
            ) : (
              top.map((n) => {
                const unread = !readIds[n.id];
                const content = (
                  <div className="flex gap-3">
                    <span className={`mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full ${severityDot(n.severity)}`} />
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className={`text-xs font-semibold ${unread ? 'text-slate-100' : 'text-slate-300'}`}>
                          {n.title}
                        </div>
                        {unread && <span className="text-[10px] font-semibold text-primary-300">NEW</span>}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">{n.message}</div>
                      <div className="mt-1 text-[11px] text-slate-600">{new Date(n.createdAt).toLocaleString()}</div>
                    </div>
                  </div>
                );

                return (
                  <Menu.Item key={n.id}>
                    {({ active }) =>
                      n.href ? (
                        <Link
                          to={n.href}
                          onClick={() => markRead(n.id)}
                          className={`block rounded-xl border border-slate-800 px-3 py-3 ${
                            active ? 'bg-slate-900/70' : 'bg-slate-950/40'
                          }`}
                        >
                          {content}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => markRead(n.id)}
                          className={`block w-full rounded-xl border border-slate-800 px-3 py-3 text-left ${
                            active ? 'bg-slate-900/70' : 'bg-slate-950/40'
                          }`}
                        >
                          {content}
                        </button>
                      )
                    }
                  </Menu.Item>
                );
              })
            )}
          </div>

          <div className="border-t border-slate-800 px-4 py-2 text-[11px] text-slate-500">
            Showing {top.length} of {notifications.length}.
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
};

