import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { SignInPage } from './components/SignInPage';
import { AccountAccessView } from './components/AccountAccessView';
import { AppSettingsDrawer } from './components/AppSettingsDrawer';
import { AppShell } from './components/AppShell';
import { DashboardView } from './components/DashboardView';
import { HabitsView } from './components/HabitsView';
import { NewTaskView } from './components/NewTaskView';
import { NotificationsModal } from './components/NotificationsModal';
import { NotFoundPage } from './components/NotFoundPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TaskDetailModal } from './components/TaskDetailModal';
import { TasksView } from './components/TasksView';
import { ServerWakeup } from './components/ServerWakeup';
import { useRoutineStore } from './hooks/useRoutineStore';
import { AppScreen, RoutineTask, MemberRelation } from './types';

function AuthLoading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center" aria-busy="true">
      <span className="font-label text-[14px] leading-5 text-ink-2 animate-pulse">
        Loading RoutineSync…
      </span>
    </div>
  );
}

function ProtectedRoute({
  children,
  signedIn,
  loading,
}: {
  children: React.ReactNode;
  signedIn: boolean;
  loading: boolean;
}) {
  if (loading) return <AuthLoading />;
  return signedIn ? <>{children}</> : <Navigate to="/signin" replace />;
}

function PublicRoute({
  children,
  signedIn,
  loading,
}: {
  children: React.ReactNode;
  signedIn: boolean;
  loading: boolean;
}) {
  if (loading) return <AuthLoading />;
  return !signedIn ? <>{children}</> : <Navigate to="/dashboard" replace />;
}

function DashboardLayout({
  activeScreen,
  setActiveScreen,
  siderOpen,
  setSiderOpen,
  notificationsOpen,
  setNotificationsOpen,
  selectedTask,
  setSelectedTask,
  toast,
  setToast,
  handleNavigate,
  unreadCount,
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
  signOut,
  handleCreateTask,
  handleSignOut,
  handleInviteMember,
}: {
  activeScreen: AppScreen;
  setActiveScreen: (screen: AppScreen) => void;
  siderOpen: boolean;
  setSiderOpen: (open: boolean) => void;
  notificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;
  selectedTask: RoutineTask | null;
  setSelectedTask: (task: RoutineTask | null) => void;
  toast: string | null;
  setToast: (toast: string | null) => void;
  handleNavigate: (screen: AppScreen) => void;
  unreadCount: number;
  user: any;
  members: any[];
  tasks: any[];
  settings: any;
  notifications: any[];
  toggleTask: (id: string) => void;
  addTask: (input: any) => any;
  updateTask: (id: string, updates: any) => void;
  deleteTask: (id: string) => void;
  inviteMember: (name: string, relation: MemberRelation, email?: string) => any;
  removeMember: (id: string) => void;
  updateSettings: (settings: any) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  signOut: () => void;
  handleCreateTask: (input: any) => void;
  handleSignOut: () => void;
  handleInviteMember: (name: string, relation: string, email?: string) => void;
}) {
  return (
    <>
      <AppShell
        activeScreen={activeScreen}
        onNavigate={handleNavigate}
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
            onNavigate={handleNavigate}
          />
        )}

        {activeScreen === 'new-task' && (
          <NewTaskView
            user={user}
            members={members}
            onCreateTask={handleCreateTask}
            onCancel={() => handleNavigate('dashboard')}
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
            onNavigate={handleNavigate}
          />
        )}

        {activeScreen === 'habits' && (
          <HabitsView
            tasks={tasks}
            members={members}
            onToggleTask={toggleTask}
            onNavigate={handleNavigate}
          />
        )}

        {activeScreen === 'account-access' && (
          <AccountAccessView
            user={user}
            members={members}
            onSignOut={handleSignOut}
            onInviteMember={handleInviteMember}
            onRemoveMember={removeMember}
            onBackToDashboard={() => handleNavigate('dashboard')}
          />
        )}
      </AppShell>

      <AppSettingsDrawer
        open={siderOpen}
        onClose={() => setSiderOpen(false)}
        user={user}
        settings={settings}
        onUpdateSettings={updateSettings}
        onNavigate={handleNavigate}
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

function AppRoutes() {
  const {
    user,
    members,
    tasks,
    settings,
    notifications,
    signedIn,
    loading,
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
    signUp,
    demoSignIn,
    signOut,
  } = useRoutineStore();

  const [activeScreen, setActiveScreen] = useState<AppScreen>('dashboard');
  const [siderOpen, setSiderOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<RoutineTask | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleNavigate = (screen: AppScreen) => {
    const pathMap: Record<AppScreen, string> = {
      dashboard: '/dashboard',
      'new-task': '/new-task',
      tasks: '/tasks',
      habits: '/habits',
      'account-access': '/account-access',
    };
    navigate(pathMap[screen]);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleCreateTask = async (input: any) => {
    const created = await addTask(input);
    if (created) {
      setToast(
        created.visibility === 'private'
          ? 'Private task saved to your schedule'
          : 'Task saved & shared with Family'
      );
      handleNavigate('dashboard');
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/signin', { replace: true });
  };

  const handleInviteMember = async (name: string, relation: string, email?: string) => {
    const added = await inviteMember(name, relation as any, email);
    if (added) {
      setToast(`${added.displayName || added.name} (${added.relation}) added to Shared Profile`);
    }
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <PublicRoute signedIn={signedIn} loading={loading}>
            <HomePage />
          </PublicRoute>
        }
      />
      <Route
        path="/signin"
        element={
          <PublicRoute signedIn={signedIn} loading={loading}>
            <SignInPage
              onSignIn={async (email: string, password: string) => {
                await signIn(email, password);
                navigate('/dashboard', { replace: true });
              }}
              onSignUp={async (name: string, email: string, password: string) => {
                await signUp(name, email, password);
                navigate('/dashboard', { replace: true });
              }}
              onDemoSignIn={async (email: string) => {
                await demoSignIn(email);
                navigate('/dashboard', { replace: true });
              }}
              members={members}
            />
          </PublicRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute signedIn={signedIn} loading={loading}>
            <DashboardLayout
              activeScreen="dashboard"
              setActiveScreen={setActiveScreen}
              siderOpen={siderOpen}
              setSiderOpen={setSiderOpen}
              notificationsOpen={notificationsOpen}
              setNotificationsOpen={setNotificationsOpen}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              toast={toast}
              setToast={setToast}
              handleNavigate={handleNavigate}
              unreadCount={unreadCount}
              user={user}
              members={members}
              tasks={tasks}
              settings={settings}
              notifications={notifications}
              toggleTask={toggleTask}
              addTask={addTask}
              updateTask={updateTask}
              deleteTask={deleteTask}
              inviteMember={inviteMember}
              removeMember={removeMember}
              updateSettings={updateSettings}
              markNotificationRead={markNotificationRead}
              markAllNotificationsRead={markAllNotificationsRead}
              signOut={signOut}
              handleCreateTask={handleCreateTask}
              handleSignOut={handleSignOut}
              handleInviteMember={handleInviteMember}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/new-task"
        element={
          <ProtectedRoute signedIn={signedIn} loading={loading}>
            <DashboardLayout
              activeScreen="new-task"
              setActiveScreen={setActiveScreen}
              siderOpen={siderOpen}
              setSiderOpen={setSiderOpen}
              notificationsOpen={notificationsOpen}
              setNotificationsOpen={setNotificationsOpen}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              toast={toast}
              setToast={setToast}
              handleNavigate={handleNavigate}
              unreadCount={unreadCount}
              user={user}
              members={members}
              tasks={tasks}
              settings={settings}
              notifications={notifications}
              toggleTask={toggleTask}
              addTask={addTask}
              updateTask={updateTask}
              deleteTask={deleteTask}
              inviteMember={inviteMember}
              removeMember={removeMember}
              updateSettings={updateSettings}
              markNotificationRead={markNotificationRead}
              markAllNotificationsRead={markAllNotificationsRead}
              signOut={signOut}
              handleCreateTask={handleCreateTask}
              handleSignOut={handleSignOut}
              handleInviteMember={handleInviteMember}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tasks"
        element={
          <ProtectedRoute signedIn={signedIn} loading={loading}>
            <DashboardLayout
              activeScreen="tasks"
              setActiveScreen={setActiveScreen}
              siderOpen={siderOpen}
              setSiderOpen={setSiderOpen}
              notificationsOpen={notificationsOpen}
              setNotificationsOpen={setNotificationsOpen}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              toast={toast}
              setToast={setToast}
              handleNavigate={handleNavigate}
              unreadCount={unreadCount}
              user={user}
              members={members}
              tasks={tasks}
              settings={settings}
              notifications={notifications}
              toggleTask={toggleTask}
              addTask={addTask}
              updateTask={updateTask}
              deleteTask={deleteTask}
              inviteMember={inviteMember}
              removeMember={removeMember}
              updateSettings={updateSettings}
              markNotificationRead={markNotificationRead}
              markAllNotificationsRead={markAllNotificationsRead}
              signOut={signOut}
              handleCreateTask={handleCreateTask}
              handleSignOut={handleSignOut}
              handleInviteMember={handleInviteMember}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/habits"
        element={
          <ProtectedRoute signedIn={signedIn} loading={loading}>
            <DashboardLayout
              activeScreen="habits"
              setActiveScreen={setActiveScreen}
              siderOpen={siderOpen}
              setSiderOpen={setSiderOpen}
              notificationsOpen={notificationsOpen}
              setNotificationsOpen={setNotificationsOpen}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              toast={toast}
              setToast={setToast}
              handleNavigate={handleNavigate}
              unreadCount={unreadCount}
              user={user}
              members={members}
              tasks={tasks}
              settings={settings}
              notifications={notifications}
              toggleTask={toggleTask}
              addTask={addTask}
              updateTask={updateTask}
              deleteTask={deleteTask}
              inviteMember={inviteMember}
              removeMember={removeMember}
              updateSettings={updateSettings}
              markNotificationRead={markNotificationRead}
              markAllNotificationsRead={markAllNotificationsRead}
              signOut={signOut}
              handleCreateTask={handleCreateTask}
              handleSignOut={handleSignOut}
              handleInviteMember={handleInviteMember}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/account-access"
        element={
          <ProtectedRoute signedIn={signedIn} loading={loading}>
            <DashboardLayout
              activeScreen="account-access"
              setActiveScreen={setActiveScreen}
              siderOpen={siderOpen}
              setSiderOpen={setSiderOpen}
              notificationsOpen={notificationsOpen}
              setNotificationsOpen={setNotificationsOpen}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              toast={toast}
              setToast={setToast}
              handleNavigate={handleNavigate}
              unreadCount={unreadCount}
              user={user}
              members={members}
              tasks={tasks}
              settings={settings}
              notifications={notifications}
              toggleTask={toggleTask}
              addTask={addTask}
              updateTask={updateTask}
              deleteTask={deleteTask}
              inviteMember={inviteMember}
              removeMember={removeMember}
              updateSettings={updateSettings}
              markNotificationRead={markNotificationRead}
              markAllNotificationsRead={markAllNotificationsRead}
              signOut={signOut}
              handleCreateTask={handleCreateTask}
              handleSignOut={handleSignOut}
              handleInviteMember={handleInviteMember}
            />
          </ProtectedRoute>
        }
      />
      <Route path="/wakeup" element={<ServerWakeup />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
