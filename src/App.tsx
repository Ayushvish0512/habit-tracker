import { useEffect, useState } from 'react';
import { AccountAccessView } from './components/AccountAccessView';
import { AppSettingsDrawer } from './components/AppSettingsDrawer';
import { AppShell } from './components/AppShell';
import { DashboardView } from './components/DashboardView';
import { HabitsView } from './components/HabitsView';
import { NewTaskView } from './components/NewTaskView';
import { NotificationsModal } from './components/NotificationsModal';
import { TaskDetailModal } from './components/TaskDetailModal';
import { TasksView } from './components/TasksView';
import { NewTaskInput, useRoutineStore } from './hooks/useRoutineStore';
import { AppScreen, RoutineTask } from './types';

export default function App() {
  const {
    user,
    members,
    tasks,
    settings,
    notifications,
    toggleTask,
    addTask,
    updateTask,
    deleteTask,
    inviteMember,
    removeMember,
    updateSettings,
    markNotificationRead,
    markAllNotificationsRead,
    signIn,
    signOut,
  } = useRoutineStore();

  const [activeScreen, setActiveScreen] = useState<AppScreen>(
    user.signedIn ? 'dashboard' : 'account-access'
  );
  const [siderOpen, setSiderOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<RoutineTask | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleCreateTask = (input: NewTaskInput) => {
    const created = addTask(input);
    if (created) {
      setToast(
        created.isPrivate
          ? 'Private task saved to your schedule'
          : 'Task saved & shared with Family'
      );
      setActiveScreen('dashboard');
    }
  };

  const handleSignOut = () => {
    signOut();
    setActiveScreen('account-access');
  };

  const handleInviteMember = (name: string, relation: 'Family' | 'Friend') => {
    const added = inviteMember(name, relation);
    if (added) {
      setToast(`${added.name} (${added.relation}) added to Shared Profile`);
    }
  };

  if (!user.signedIn) {
    return (
      <>
        <AccountAccessView
          user={user}
          members={members}
          onSignIn={(email) => {
            signIn(email);
            setActiveScreen('dashboard');
          }}
          onSignOut={handleSignOut}
          onInviteMember={handleInviteMember}
          onRemoveMember={removeMember}
          onBackToDashboard={() => setActiveScreen('dashboard')}
        />
        {toast && (
          <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-inverse text-on-inverse font-label text-[13px] font-medium shadow-lg">
            {toast}
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <AppShell
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
        onOpenSider={() => setSiderOpen(true)}
        onOpenNotifications={() => setNotificationsOpen(true)}
        unreadNotifications={unreadCount}
        user={user}
        members={members}
        showFloatingAdd={activeScreen === 'dashboard'}
      >
        {activeScreen === 'dashboard' && (
          <DashboardView
            tasks={tasks}
            members={members}
            settings={settings}
            onToggleTask={toggleTask}
            onSelectTask={setSelectedTask}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'new-task' && (
          <NewTaskView
            user={user}
            members={members}
            onCreateTask={handleCreateTask}
            onCancel={() => setActiveScreen('dashboard')}
          />
        )}

        {activeScreen === 'tasks' && (
          <TasksView
            tasks={tasks}
            settings={settings}
            onToggleTask={toggleTask}
            onSelectTask={setSelectedTask}
            onDeleteTask={(id) => {
              deleteTask(id);
              setToast('Task removed');
            }}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'habits' && (
          <HabitsView
            tasks={tasks}
            members={members}
            onToggleTask={toggleTask}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'account-access' && (
          <AccountAccessView
            user={user}
            members={members}
            onSignIn={(email) => {
              signIn(email);
              setToast('Profile updated');
            }}
            onSignOut={handleSignOut}
            onInviteMember={handleInviteMember}
            onRemoveMember={removeMember}
            onBackToDashboard={() => setActiveScreen('dashboard')}
          />
        )}
      </AppShell>

      <AppSettingsDrawer
        open={siderOpen}
        onClose={() => setSiderOpen(false)}
        user={user}
        settings={settings}
        onUpdateSettings={updateSettings}
        onNavigate={setActiveScreen}
        onSignOut={handleSignOut}
      />

      <NotificationsModal
        open={notificationsOpen}
        notifications={notifications}
        onClose={() => setNotificationsOpen(false)}
        onMarkRead={markNotificationRead}
        onMarkAllRead={markAllNotificationsRead}
      />

      <TaskDetailModal
        task={selectedTask}
        members={members}
        onClose={() => setSelectedTask(null)}
        onSave={(id, updates) => {
          updateTask(id, updates);
          setToast('Task updated');
        }}
        onDelete={(id) => {
          deleteTask(id);
          setToast('Task deleted');
        }}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-inverse text-on-inverse font-label text-[13px] font-medium shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </>
  );
}
