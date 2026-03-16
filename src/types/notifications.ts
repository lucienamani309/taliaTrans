export type NotificationType = 'new_driver' | 'pending_approval' | 'low_tokens' | 'problem_trip';

export type NotificationSeverity = 'info' | 'warning' | 'critical';

export interface AdminNotification {
  id: string;
  type: NotificationType;
  severity: NotificationSeverity;
  title: string;
  message: string;
  createdAt: string; // ISO
  href?: string; // deep link into app
}

