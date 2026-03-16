import type { AdminNotification } from '../types/notifications';
import { getDriversSnapshot } from './drivers';
import type { Driver } from '../types/driver';

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(16).slice(2, 10)}-${Date.now().toString(16)}`;
}

function nowIso() {
  return new Date().toISOString();
}

function lowTokenDrivers(drivers: Driver[], threshold: number) {
  return drivers.filter((d) => d.status === 'active' && d.tokensBalance <= threshold);
}

// Simulated: returns a snapshot of notifications based on current mock state,
// plus occasional "problematic trip" alerts to mimic real operations.
export async function fetchAdminNotifications(): Promise<AdminNotification[]> {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const drivers = getDriversSnapshot();

  const notifications: AdminNotification[] = [];

  const pending = drivers.filter((d) => d.status === 'pending');
  if (pending.length > 0) {
    notifications.push({
      id: `pending-${pending.length}`,
      type: 'pending_approval',
      severity: 'warning',
      title: 'Drivers pending approval',
      message: `${pending.length} driver(s) awaiting approval.`,
      createdAt: nowIso(),
      href: '/drivers'
    });
  }

  const low = lowTokenDrivers(drivers, 15);
  if (low.length > 0) {
    const names = low.slice(0, 3).map((d) => d.name).join(', ');
    notifications.push({
      id: `lowtokens-${low.length}`,
      type: 'low_tokens',
      severity: 'warning',
      title: 'Low token balance drivers',
      message: `${low.length} active driver(s) have low tokens${names ? ` (e.g. ${names})` : ''}.`,
      createdAt: nowIso(),
      href: '/tokens'
    });
  }

  // Simulate new driver registration occasionally
  if (Math.random() < 0.35) {
    notifications.push({
      id: uid('newdriver'),
      type: 'new_driver',
      severity: 'info',
      title: 'New driver registration',
      message: 'A new driver has registered and submitted documents.',
      createdAt: nowIso(),
      href: '/drivers'
    });
  }

  // Simulate problematic trips occasionally
  if (Math.random() < 0.25) {
    notifications.push({
      id: uid('trip'),
      type: 'problem_trip',
      severity: 'critical',
      title: 'Problematic trip detected',
      message: 'A trip was flagged for cancellation or rider complaint. Review details.',
      createdAt: nowIso(),
      href: '/trips'
    });
  }

  // Most recent first
  return notifications.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

