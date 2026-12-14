import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import {
  HouseholdMember,
  RoutineTask,
  NotificationItem,
  AppSettings,
  UserSession,
  ScheduleType,
  TaskCategory,
  NewTaskInput,
  AssigneeType,
  Visibility,
} from '../types';

export interface UseRoutineStoreReturn {
  user: UserSession | null;
  members: HouseholdMember[];
  tasks: RoutineTask[];
  settings: AppSettings;
  notifications: NotificationItem[];
  signedIn: boolean;
  loading: boolean;
  toggleTask: (id: string) => void;
  addTask: (input: NewTaskInput) => RoutineTask | null;
  updateTask: (id: string, updates: Partial<RoutineTask>) => void;
  deleteTask: (id: string) => void;
  inviteMember: (name: string, relation: 'Owner' | 'Family' | 'Friend', email?: string) => HouseholdMember | null;
  removeMember: (id: string) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  demoSignIn: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetDemoData: () => void;
  refresh: () => Promise<void>;
}

export function useRoutineStore(): UseRoutineStoreReturn {
  const [state, setState] = useState({
    user: null as UserSession | null,
    members: [] as HouseholdMember[],
    tasks: [] as RoutineTask[],
    settings: {
      notificationsEnabled: true,
      privateTaskLock: false,
    } as AppSettings,
    notifications: [] as NotificationItem[],
    signedIn: false,
    loading: true,
  });

  useEffect(() => {
    const init = async () => {
      try {
        const { user } = await api.auth.me();
        setState((prev) => ({ ...prev, user, signedIn: true, loading: false }));
        await loadData(user.id);
      } catch {
        setState((prev) => ({ ...prev, loading: false }));
      }
    };
    init();
  }, []);

  const loadData = async (userId: string) => {
    try {
      const [membersRes, tasksRes, notifsRes] = await Promise.all([
        api.members.list(),
        api.tasks.list(),
        api.notifications.list(),
      ]);
      setState((prev) => ({
        ...prev,
        members: membersRes.members,
        tasks: tasksRes.tasks,
        notifications: notifsRes.notifications,
      }));
    } catch {
      // ignore load errors
    }
  };

  const toggleTask = useCallback((id: string) => {
    const target = state.tasks.find((t) => t.id === id);
    if (!target) return;
    const nextCompleted = !(target.completed ?? false);
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === id ? { ...task, completed: nextCompleted } : task
      ),
    }));
    // Background sync
    api.occurrences
      .update(id, { status: nextCompleted ? 'done' : 'pending', completedByMemberId: state.user?.id ?? '' })
      .catch(() => {});
  }, [state.tasks, state.user]);

  const addTask = useCallback((input: NewTaskInput): RoutineTask | null => {
    if (!input.title.trim()) return null;
    const newTask: RoutineTask = {
      id: `task-${Date.now()}`,
      title: input.title.trim(),
      notes: input.notes,
      category: input.category,
      assignee: input.assigneeMemberId ? { type: input.assigneeType, memberId: input.assigneeMemberId } : input.assigneeName ?? 'Shared Household',
      visibility: input.visibility,
      schedule: {
        type: input.scheduleType,
        startDate: input.startDate,
        endDate: input.endDate,
        allDay: input.allDay,
        timeOfDay: input.timeOfDay,
        daysOfWeek: input.daysOfWeek,
        intervalWeeks: input.intervalWeeks,
        timezone: input.timezone,
      },
      reminder: { enabled: input.reminderEnabled, leadMinutes: input.reminderLeadMinutes },
      escalateIfMissed: input.escalateIfMissed,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      // Legacy
      assigneeName: input.assigneeName,
      scheduleType: input.scheduleType,
      timing: input.timeOfDay ?? input.startDate,
      subtitle: `${input.category} · ${input.startDate}`,
      isPrivate: input.visibility === 'private',
    };
    setState((prev) => ({ ...prev, tasks: [newTask, ...prev.tasks] }));
    // Background sync
    api.tasks.create(input).catch(() => {});
    return newTask;
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<RoutineTask>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => (task.id === id ? { ...task, ...updates } : task)),
    }));
    api.tasks.update(id, updates).catch(() => {});
  }, []);

  const deleteTask = useCallback((id: string) => {
    setState((prev) => ({ ...prev, tasks: prev.tasks.filter((t) => t.id !== id) }));
    api.tasks.remove(id).catch(() => {});
  }, []);

  const inviteMember = useCallback((name: string, relation: 'Owner' | 'Family' | 'Friend', email?: string): HouseholdMember | null => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const ownMember =
      state.members.find((m) => m.email && state.user && m.email === state.user.email) ||
      state.members.find((m) => m.householdId);
    const householdId = ownMember?.householdId || '';
    const tempId = `member-${Date.now()}`;
    const newMember: HouseholdMember = {
      id: tempId,
      householdId: householdId || undefined,
      displayName: trimmed,
      name: trimmed,
      relation,
      status: 'invited',
      linked: false,
      email,
      invitedEmail: email,
    };
    setState((prev) => ({ ...prev, members: [...prev.members, newMember] }));
    api.members
      .invite(householdId, trimmed, relation, email)
      .then(({ member }) => {
        setState((prev) => ({
          ...prev,
          members: prev.members.some((m) => m.id === member.id)
            ? prev.members.filter((m) => m.id !== tempId)
            : prev.members.map((m) => (m.id === tempId ? member : m)),
        }));
      })
      .catch(() => {});
    return newMember;
  }, [state.members, state.user]);

  const removeMember = useCallback((id: string) => {
    setState((prev) => ({ ...prev, members: prev.members.filter((m) => m.id !== id || m.relation === 'Owner') }));
    api.members.remove(id).catch(() => {});
  }, []);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...partial } }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
    api.notifications.markRead(id).catch(() => {});
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const { user, token } = await api.auth.signin(email, password);
    setState((prev) => ({ ...prev, user: { ...user, signedIn: true, token }, signedIn: true, members: [], tasks: [], notifications: [] }));
    await loadData(user.id);
  }, []);

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    const { user, token } = await api.auth.signup(name, email, password);
    setState((prev) => ({ ...prev, user: { ...user, signedIn: true, token }, signedIn: true, members: [], tasks: [], notifications: [] }));
    await loadData(user.id);
  }, []);

  const demoSignIn = useCallback(async (email: string) => {
    const { user, token } = await api.auth.demoSignin(email);
    setState((prev) => ({ ...prev, user: { ...user, signedIn: true, token }, signedIn: true, members: [], tasks: [], notifications: [] }));
    await loadData(user.id);
  }, []);

  const signOut = useCallback(async () => {
    await api.auth.signout().catch(() => {});
    setState({
      user: null,
      members: [],
      tasks: [],
      settings: { notificationsEnabled: true, privateTaskLock: false },
      notifications: [],
      signedIn: false,
      loading: false,
    });
  }, []);

  const resetDemoData = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true }));
  }, []);

  const refresh = useCallback(async () => {
    if (state.user) {
      await loadData(state.user.id);
    }
  }, [state.user]);

  return {
    ...state,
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
    resetDemoData,
    refresh,
  };
}
