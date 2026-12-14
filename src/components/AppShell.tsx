import { ReactNode } from 'react';
import { AppScreen, HouseholdMember, UserSession } from '../types';
import { ResilientImage } from './ResilientImage';

interface AppShellProps {
  activeScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  onOpenSider: () => void;
  onOpenNotifications: () => void;
  unreadNotifications: number;
  user: UserSession;
  members: HouseholdMember[];
  showFloatingAdd?: boolean;
  children: ReactNode;
}

const NAV_ITEMS: { id: AppScreen; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Home', icon: 'home' },
  { id: 'new-task', label: 'New Task', icon: 'add_circle' },
  { id: 'tasks', label: 'Tasks', icon: 'checklist' },
  { id: 'habits', label: 'Habits', icon: 'local_fire_department' },
  { id: 'account-access', label: 'Profile', icon: 'person' },
];

function isLinkedMember(member: HouseholdMember): boolean {
  return member.linked ?? (member.status === 'active' && !!member.userId);
}

export function AppShell({
  activeScreen,
  onNavigate,
  onOpenSider,
  onOpenNotifications,
  unreadNotifications,
  user,
  members,
  showFloatingAdd = false,
  children,
}: AppShellProps) {
  const isNewTask = activeScreen === 'new-task';
  const isProfile = activeScreen === 'account-access';

  const screenTitleMap: Record<AppScreen, string> = {
    dashboard: 'Dashboard',
    'new-task': 'New Task',
    tasks: 'All Tasks',
    habits: 'Habits & Analytics',
    'account-access': 'Account Access',
  };

  return (
    <div className="min-h-screen bg-background text-on-background">
      <div className="lg:max-w-6xl lg:mx-auto lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 lg:px-6 lg:py-6">
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden lg:flex flex-col justify-between bg-surface border border-line rounded-2xl p-5 sticky top-6 h-[calc(100vh-3rem)]">
          <div className="flex flex-col gap-6">
            {/* Brand */}
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-line">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="inline-flex items-center gap-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-primary text-on-primary shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    sync_saved_locally
                  </span>
                </span>
                <div>
                  <div className="font-title text-[16px] leading-5 font-semibold text-ink">
                    RoutineSync
                  </div>
                  <div className="font-label text-[12px] text-ink-2">Family &amp; Self</div>
                </div>
              </button>
            </div>

            {/* Navigation */}
            <nav aria-label="Desktop navigation" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeScreen === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 font-label text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-primary-soft text-on-primary-soft font-semibold'
                        : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Shared Household Quick List */}
            <div className="pt-4 border-t border-line flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-[12px] font-semibold text-ink-2">
                  Shared Household
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('account-access')}
                  className="font-label text-[12px] font-medium text-primary hover:underline cursor-pointer"
                >
                  Manage
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {members.map((member) => (
                  <div key={member.id} className="flex items-center gap-2.5">
                    <ResilientImage
                      src={member.avatarUrl}
                      alt={member.name}
                      fallbackText={member.name}
                      className="w-7 h-7 rounded-full object-cover border border-line shrink-0 text-[11px]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-label text-[13px] font-medium text-ink truncate">
                        {member.name}
                      </div>
                      <div className="font-label text-[11px] text-ink-2 truncate">
                        {isLinkedMember(member)
                          ? `${member.email || member.relation}${member.householdName ? ` · ${member.householdName}` : ''}`
                          : `Pending invite${member.invitedEmail ? ` · ${member.invitedEmail}` : ''}${member.householdName ? ` · ${member.householdName}` : ''}`}
                      </div>
                    </div>
                    <span className="font-label text-[11px] text-ink-2 shrink-0">
                      {member.relation}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-line flex flex-col gap-2">
            <button
              type="button"
              onClick={onOpenSider}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-surface-2 border border-line text-ink font-label text-[13px] font-medium flex items-center justify-between hover:bg-primary-soft/60 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  tune
                </span>
                App Settings
              </span>
              <span className="material-symbols-outlined text-[18px] text-ink-2" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </aside>

        {/* Main Content Column (faithful 390px–430px mobile, expansive desktop) */}
        <div className="min-h-screen lg:min-h-0 max-w-[430px] lg:max-w-none mx-auto w-full flex flex-col justify-between pb-24 lg:pb-8">
          <div>
            {/* Sticky App Bar */}
            {!isProfile && (
              <header className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-line px-4 lg:px-0 lg:pb-4 lg:mb-6 py-3 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <button
                      type="button"
                      onClick={onOpenSider}
                      aria-label="Open app settings"
                      className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-line text-ink transition-colors duration-150 hover:bg-surface-2 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">menu</span>
                    </button>

                    {!isNewTask ? (
                      <>
                        <ResilientImage
                          src={user.avatarUrl}
                          alt={user.name}
                          fallbackText={user.name}
                          className="w-10 h-10 rounded-full object-cover border border-line shrink-0 text-[13px]"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="font-label text-[12px] leading-4 font-medium text-ink-2 truncate">
                            RoutineSync · Good morning
                          </span>
                          <h1 className="font-headline text-[20px] leading-[26px] font-semibold tracking-[-0.2px] text-ink truncate">
                            {user.name}
                          </h1>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col min-w-0">
                        <h1 className="font-headline text-[20px] leading-[26px] font-semibold tracking-[-0.2px] text-ink">
                          New Task
                        </h1>
                        <p className="font-label text-[12px] leading-4 font-medium text-ink-2">
                          Create shared or private task
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={onOpenNotifications}
                      aria-label="Notifications"
                      className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-line text-ink transition-colors duration-150 hover:bg-surface-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">notifications</span>
                      {unreadNotifications > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-on-primary font-label text-[11px] font-semibold flex items-center justify-center tabular-nums">
                          {unreadNotifications}
                        </span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('new-task')}
                      aria-label="Quick Add"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-line text-ink transition-colors duration-150 hover:bg-surface-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">add</span>
                    </button>
                  </div>
                </div>

                {!isNewTask && (
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-title text-[16px] leading-[22px] font-semibold tracking-[-0.1px] text-ink">
                      {screenTitleMap[activeScreen]}
                    </span>
                    <span className="font-label text-[12px] leading-4 font-medium text-ink-2 tabular-nums">
                      Friday, December 11, 2026
                    </span>
                  </div>
                )}
              </header>
            )}

            <main className={isProfile ? '' : 'px-4 lg:px-0 pt-4 lg:pt-0'}>{children}</main>
          </div>

          {/* Mobile Floating Action Button (Dashboard only) */}
          {showFloatingAdd && (
            <div className="lg:hidden fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 pointer-events-none flex justify-end z-30">
              <button
                type="button"
                onClick={() => onNavigate('new-task')}
                className="pointer-events-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary shadow-md transition-all duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  add
                </span>
                <span className="font-label text-[14px] leading-5 font-semibold whitespace-nowrap">
                  Add Task
                </span>
              </button>
            </div>
          )}

          {/* Mobile Fixed Bottom Tab Bar */}
          <nav
            aria-label="Primary navigation"
            className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface/95 backdrop-blur-md border-t border-line px-2 py-2 z-20"
          >
            <ul className="grid grid-cols-5 items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeScreen === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-primary-soft text-on-primary-soft'
                          : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[20px]"
                        style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="font-label text-[11px] leading-4 font-medium whitespace-nowrap">
                        {item.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
