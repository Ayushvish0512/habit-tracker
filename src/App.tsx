import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { SignInPage } from './components/SignInPage';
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

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useRoutineStore();
  return user.signedIn ? <>{children}</> : <Navigate to="/signin" replace />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user } = useRoutineStore();
  return !user.signedIn ? <>{children}</> : <Navigate to="/dashboard" replace />;
}

function AppRoutes() {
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

  const [activeScreen, setActiveScreen] = useState<AppScreen>('dashboard');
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
    setActiveScreen('dashboard');
  };

  const handleInviteMember = (name: string, relation: 'Family' | 'Friend') => {
    const added = inviteMember(name, relation);
    if (added) {
      setToast(`${added.name} (${added.relation}) added to Shared Profile`);
    }
  };

  return (
    <Routes>
      {/* Public routes - only accessible when not signed in */}
      <Route
        path="/"
        element={
          <PublicRoute>
            <HomePage />
          </PublicRoute>
        }
      />
      <Route
        path="/signin"
        element={
          <PublicRoute>
            <SignInPage
              onSignIn={(email) => {
                signIn(email);
              }}
              members={members}
            />
          </PublicRoute>
        }
      />

      {/* Protected routes - only accessible when signed in */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppLayout
              activeScreen="dashboard"
              setActiveScreen={setActiveScreen}
              siderOpen={siderOpen}
              setSiderOpen={setSiderOpen}
              notificationsOpen={notificationsOpen}
              setNotificationsOpen={setNotificationsOpen}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              toast={toast}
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
              signIn={signIn}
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
          <ProtectedRoute>
            <AppLayout
              activeScreen="new-task"
              setActiveScreen={setActiveScreen}
              siderOpen={siderOpen}
              setSiderOpen={setSiderOpen}
              notificationsOpen={notificationsOpen}
              setNotificationsOpen={setNotificationsOpen}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              toast={toast}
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
              signIn={signIn}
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
          <ProtectedRoute>
            <AppLayout
              activeScreen="tasks"
              setActiveScreen={setActiveScreen}
              siderOpen={siderOpen}
              setSiderOpen={setSiderOpen}
              notificationsOpen={notificationsOpen}
              setNotificationsOpen={setNotificationsOpen}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              toast={toast}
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
              signIn={signIn}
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
          <ProtectedRoute>
            <AppLayout
              activeScreen="habits"
              setActiveScreen={setActiveScreen}
              siderOpen={siderOpen}
              setSiderOpen={setSiderOpen}
              notificationsOpen={notificationsOpen}
              setNotificationsOpen={setNotificationsOpen}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              toast={toast}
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
              signIn={signIn}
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
          <ProtectedRoute>
            <AppLayout
              activeScreen="account-access"
              setActiveScreen={setActiveScreen}
              siderOpen={siderOpen}
              setSiderOpen={setSiderOpen}
              notificationsOpen={notificationsOpen}
              setNotificationsOpen={setNotificationsOpen}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              toast={toast}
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
              signIn={signIn}
              signOut={signOut}
              handleCreateTask={handleCreateTask}
              handleSignOut={handleSignOut}
              handleInviteMember={handleInviteMember}
            />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

interface AppLayoutProps {
  activeScreen: AppScreen;
  setActiveScreen: (screen: AppScreen) => void;
  siderOpen: boolean;
  setSiderOpen: (open: boolean) => void;
  notificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;
  selectedTask: RoutineTask | null;
  setSelectedTask: (task: RoutineTask | null) => void;
  toast: string | null;
  unreadCount: number;
  user: any;
  members: any[];
  tasks: any[];
  settings: any;
  notifications: any[];
  toggleTask: (id: string) => void;
  addTask: (input: NewTaskInput) => any;
  updateTask: (id: string, updates: any) => void;
  deleteTask: (id: string) => void;
  inviteMember: (name: string, relation: 'Family' | 'Friend') => any;
  removeMember: (id: string) => void;
  updateSettings: (settings: any) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  signIn: (email: string) => void;
  signOut: () => void;
  handleCreateTask: (input: NewTaskInput) => void;
  handleSignOut: () => void;
  handleInviteMember: (name: string, relation: 'Family' | 'Friend') => void;
}

function AppLayout({
  activeScreen,
  setActiveScreen,
  siderOpen,
  setSiderOpen,
  notificationsOpen,
  setNotificationsOpen,
  selectedTask,
  setSelectedTask,
  toast,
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
  signIn,
  signOut,
  handleCreateTask,
  handleSignOut,
  handleInviteMember,
}: AppLayoutProps) {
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

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}