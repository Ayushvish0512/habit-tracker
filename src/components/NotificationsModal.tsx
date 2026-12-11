import { NotificationItem } from '../types';

interface NotificationsModalProps {
  open: boolean;
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export function NotificationsModal({
  open,
  notifications,
  onClose,
  onMarkRead,
  onMarkAllRead,
}: NotificationsModalProps) {
  if (!open) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-inverse/40 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notificationsHeading"
    >
      <div className="w-full max-w-[430px] bg-surface border border-line rounded-t-3xl sm:rounded-2xl p-5 flex flex-col gap-4 shadow-xl max-h-[80vh]">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div>
            <h2 id="notificationsHeading" className="font-title text-[16px] font-semibold text-ink">
              Family &amp; Routine Alerts
            </h2>
            <p className="font-label text-[12px] text-ink-2 tabular-nums">
              {unreadCount} unread notifications
            </p>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="font-label text-[12px] font-semibold text-primary hover:underline cursor-pointer"
              >
                Mark all read
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-2 text-ink hover:bg-primary-soft cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        <div className="overflow-y-auto flex flex-col gap-2 pr-1">
          {notifications.length === 0 ? (
            <p className="font-body text-[14px] text-ink-2 text-center py-6">
              You are all caught up.
            </p>
          ) : (
            notifications.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onMarkRead(item.id)}
                className={`w-full p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  item.read
                    ? 'bg-surface border-line text-ink-2'
                    : 'bg-primary-soft/40 border-primary/30 text-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[13px] font-semibold text-ink">
                    {item.title}
                  </span>
                  <span className="font-label text-[11px] text-ink-2 shrink-0 tabular-nums">
                    {item.timeAgo}
                  </span>
                </div>
                <p className="font-body text-[12px] text-ink-2 mt-0.5">{item.detail}</p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
