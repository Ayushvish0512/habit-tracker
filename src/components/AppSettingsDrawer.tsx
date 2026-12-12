import { AppScreen, AppSettings, UserSession } from '../types';
import { ResilientImage } from './ResilientImage';

interface AppSettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  user: UserSession;
  settings: AppSettings;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onNavigate: (screen: AppScreen) => void;
  onSignOut: () => void;
}

const QUIET_HOUR_PRESETS = ['22:00 – 07:00', '23:00 – 06:30', 'Off'];

export function AppSettingsDrawer({
  open,
  onClose,
  user,
  settings,
  onUpdateSettings,
  onNavigate,
  onSignOut,
}: AppSettingsDrawerProps) {
  if (!open) return null;

  const cycleQuietHours = () => {
    const current = settings.quietHours ?? '22:00 – 07:00';
    const idx = QUIET_HOUR_PRESETS.indexOf(current);
    const next = QUIET_HOUR_PRESETS[(idx + 1) % QUIET_HOUR_PRESETS.length];
    onUpdateSettings({ quietHours: next });
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-inverse/40 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sider Drawer */}
      <aside
        aria-label="App Settings"
        className="relative z-10 min-h-screen w-80 max-w-[85vw] bg-surface border-r border-line p-4 flex flex-col justify-between gap-4 shadow-xl overflow-y-auto"
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <ResilientImage
                src={user.avatarUrl}
                alt={user.name}
                fallbackText={user.name}
                className="w-9 h-9 rounded-full object-cover border border-line text-[12px]"
              />
              <div className="flex flex-col">
                <span className="font-title text-[16px] leading-[22px] font-semibold text-ink">
                  App Settings
                </span>
                <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                  RoutineSync · {user.name}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close app settings"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-2 text-ink hover:bg-primary-soft transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          {/* Notification Settings */}
          <section className="flex flex-col gap-2">
            <h2 className="font-label text-[12px] leading-4 font-semibold text-ink-2">
              Notifications
            </h2>
            <div className="bg-surface-2 border border-line rounded-xl divide-y divide-line">
              <label className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer">
                <span className="font-body text-[14px] leading-5 text-ink">
                  Task &amp; Habit Reminders
                </span>
                <input
                  type="checkbox"
                  checked={settings.taskReminders ?? true}
                  onChange={(e) => onUpdateSettings({ taskReminders: e.target.checked })}
                  className="w-4 h-4 rounded-sm border-line text-primary accent-primary focus:ring-primary cursor-pointer"
                />
              </label>
              <label className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer">
                <span className="font-body text-[14px] leading-5 text-ink">
                  Family Activity Alerts
                </span>
                <input
                  type="checkbox"
                  checked={settings.familyAlerts ?? true}
                  onChange={(e) => onUpdateSettings({ familyAlerts: e.target.checked })}
                  className="w-4 h-4 rounded-sm border-line text-primary accent-primary focus:ring-primary cursor-pointer"
                />
              </label>
              <button
                type="button"
                onClick={cycleQuietHours}
                className="w-full px-3 py-2.5 flex items-center justify-between gap-2 hover:bg-primary-soft/40 transition-colors cursor-pointer text-left"
              >
                <span className="font-body text-[14px] leading-5 text-ink">Quiet Hours</span>
                <span className="font-label text-[12px] leading-4 font-medium text-ink-2 tabular-nums">
                  {settings.quietHours ?? '22:00 – 07:00'}
                </span>
              </button>
            </div>
          </section>

          {/* Camera & Mic Settings */}
          <section className="flex flex-col gap-2">
            <h2 className="font-label text-[12px] leading-4 font-semibold text-ink-2">
              Camera &amp; Microphone
            </h2>
            <div className="bg-surface-2 border border-line rounded-xl divide-y divide-line">
              <label className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-ink-2" aria-hidden="true">
                    photo_camera
                  </span>
                  <span className="font-body text-[14px] leading-5 text-ink">Camera Access</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.cameraAccess ?? false}
                  onChange={(e) => onUpdateSettings({ cameraAccess: e.target.checked })}
                  className="w-4 h-4 rounded-sm border-line text-primary accent-primary focus:ring-primary cursor-pointer"
                />
              </label>
              <label className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-ink-2" aria-hidden="true">
                    mic
                  </span>
                  <span className="font-body text-[14px] leading-5 text-ink">
                    Microphone Access
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.microphoneAccess ?? false}
                  onChange={(e) => onUpdateSettings({ microphoneAccess: e.target.checked })}
                  className="w-4 h-4 rounded-sm border-line text-primary accent-primary focus:ring-primary cursor-pointer"
                />
              </label>
            </div>
          </section>

          {/* Other App Settings */}
          <section className="flex flex-col gap-2">
            <h2 className="font-label text-[12px] leading-4 font-semibold text-ink-2">
              Other Settings
            </h2>
            <div className="bg-surface-2 border border-line rounded-xl divide-y divide-line">
              <label className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer">
                <span className="font-body text-[14px] leading-5 text-ink">Private Task Lock</span>
                <input
                  type="checkbox"
                  checked={settings.privateTaskLock}
                  onChange={(e) => onUpdateSettings({ privateTaskLock: e.target.checked })}
                  className="w-4 h-4 rounded-sm border-line text-primary accent-primary focus:ring-primary cursor-pointer"
                />
              </label>
              <label className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer">
                <span className="font-body text-[14px] leading-5 text-ink">
                  Biweekly &amp; Recurring Sync
                </span>
                <input
                  type="checkbox"
                  checked={settings.biweeklySync ?? true}
                  onChange={(e) => onUpdateSettings({ biweeklySync: e.target.checked })}
                  className="w-4 h-4 rounded-sm border-line text-primary accent-primary focus:ring-primary cursor-pointer"
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('account-access');
                }}
                className="w-full px-3 py-2.5 flex items-center justify-between gap-2 hover:bg-primary-soft/50 transition-colors cursor-pointer text-left"
              >
                <span className="font-body text-[14px] leading-5 text-ink">
                  Shared Profile Access
                </span>
                <span className="material-symbols-outlined text-[18px] text-ink-2" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </section>
        </div>

        <div className="pt-3 border-t border-line flex items-center justify-between">
          <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
            RoutineSync v1.0
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onSignOut();
            }}
            className="font-label text-[12px] leading-4 font-semibold text-danger hover:underline cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </aside>
    </div>
  );
}
