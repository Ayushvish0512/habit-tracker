import { useEffect, useState } from 'react';
import {
  INITIAL_MEMBERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SETTINGS,
  INITIAL_TASKS,
  INITIAL_USER,
} from '../data/initialData';
import {
  AppSettings,
  HouseholdMember,
  NotificationItem,
  RoutineTask,
  ScheduleType,
  TaskCategory,
  UserSession,
} from '../types';

const STORAGE_KEY = 'routinesync_state_v1';

interface PersistedState {
  user: UserSession;
  members: HouseholdMember[];
  tasks: RoutineTask[];
  settings: AppSettings;
  notifications: NotificationItem[];
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        user: parsed.user ?? INITIAL_USER,
        members: Array.isArray(parsed.members) && parsed.members.length > 0 ? parsed.members : INITIAL_MEMBERS,
        tasks: Array.isArray(parsed.tasks) ? parsed.tasks : INITIAL_TASKS,
        settings: parsed.settings ? { ...INITIAL_SETTINGS, ...parsed.settings } : INITIAL_SETTINGS,
        notifications: Array.isArray(parsed.notifications) ? parsed.notifications : INITIAL_NOTIFICATIONS,
      };
    }
  } catch {
    // Fallback to initial state if storage is unavailable or corrupted
  }
  return {
    user: INITIAL_USER,
    members: INITIAL_MEMBERS,
    tasks: INITIAL_TASKS,
    settings: INITIAL_SETTINGS,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

export interface NewTaskInput {
  title: string;
  category: TaskCategory;
  assignee: string;
  scheduleType: ScheduleType;
  timing: string;
  isPrivate: boolean;
}

export function useRoutineStore() {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const toggleTask = (id: string) => {
    setState((prev) => {
      const target = prev.tasks.find((t) => t.id === id);
      const nextCompleted = target ? !target.completed : false;
      const tasks = prev.tasks.map((task) =>
        task.id === id ? { ...task, completed: nextCompleted } : task
      );

      let notifications = prev.notifications;
      if (target && nextCompleted && !target.isPrivate && prev.settings.familyAlerts) {
        notifications = [
          {
            id: `notif-${Date.now()}`,
            title: `${prev.user.name} completed ${target.title}`,
            detail: `${target.category} · ${target.timing}`,
            timeAgo: 'Just now',
            read: false,
          },
          ...prev.notifications,
        ].slice(0, 15);
      }

      return { ...prev, tasks, notifications };
    });
  };

  const addTask = (input: NewTaskInput) => {
    const cleanTitle = input.title.trim();
    if (!cleanTitle) return null;

    const timingLabel = input.timing.trim() || 'Today';
    const subtitleParts: string[] = [];

    if (input.isPrivate) {
      subtitleParts.push('Self (Private)');
    } else if (input.assignee === 'Shared Household') {
      subtitleParts.push('Family shared event');
    } else if (input.assignee === state.user.name) {
      subtitleParts.push('Personal routine');
    } else {
      const member = state.members.find((m) => m.name === input.assignee);
      subtitleParts.push(
        member?.relation === 'Friend'
          ? `Shared with ${input.assignee}`
          : `Assigned to ${input.assignee}`
      );
    }

    subtitleParts.push(timingLabel);
    if (input.scheduleType !== 'One-time') {
      subtitleParts.push(input.scheduleType);
    }

    const newTask: RoutineTask = {
      id: `task-${Date.now()}`,
      title: cleanTitle,
      category: input.category,
      assignee: input.assignee,
      scheduleType: input.scheduleType,
      timing: timingLabel,
      subtitle: subtitleParts.join(' · '),
      isPrivate: input.isPrivate,
      completed: false,
      streakDays: input.category === 'Habits' ? 1 : undefined,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => {
      const shouldNotify = !input.isPrivate && prev.settings.familyAlerts;
      const nextNotifications = shouldNotify
        ? [
            {
              id: `notif-${Date.now()}`,
              title: `New ${input.category.toLowerCase()} task shared`,
              detail: `"${cleanTitle}" assigned to ${input.assignee} · ${timingLabel}`,
              timeAgo: 'Just now',
              read: false,
            },
            ...prev.notifications,
          ].slice(0, 15)
        : prev.notifications;

      return {
        ...prev,
        tasks: [newTask, ...prev.tasks],
        notifications: nextNotifications,
      };
    });

    return newTask;
  };

  const updateTask = (id: string, updates: Partial<RoutineTask>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => (task.id === id ? { ...task, ...updates } : task)),
    }));
  };

  const deleteTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((task) => task.id !== id),
    }));
  };

  const inviteMember = (name: string, relation: 'Family' | 'Friend') => {
    const trimmed = name.trim();
    if (!trimmed) return null;

    const newMember: HouseholdMember = {
      id: `member-${Date.now()}`,
      name: trimmed,
      relation,
      email: `${trimmed.toLowerCase().replace(/\s+/g, '.')}@routinesync.app`,
    };

    setState((prev) => ({
      ...prev,
      members: [...prev.members, newMember],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: `${trimmed} (${relation}) added to Shared Profile`,
          detail: 'Can now view and add shared household tasks',
          timeAgo: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ].slice(0, 15),
    }));

    return newMember;
  };

  const removeMember = (id: string) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m.id !== id || m.relation === 'Owner'),
    }));
  };

  const updateSettings = (partial: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const signIn = (email: string) => {
    setState((prev) => {
      const cleanEmail = email.trim() || 'alex@routinesync.app';
      const matchedMember = prev.members.find(
        (m) => m.email?.toLowerCase() === cleanEmail.toLowerCase()
      );
      const derivedName =
        matchedMember?.name ||
        cleanEmail
          .split('@')[0]
          .replace(/[._-]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase()) ||
        'Alex';

      return {
        ...prev,
        user: {
          signedIn: true,
          email: cleanEmail,
          name: derivedName,
          avatarUrl: matchedMember?.avatarUrl ?? prev.user.avatarUrl,
        },
      };
    });
  };

  const signOut = () => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, signedIn: false },
    }));
  };

  const resetDemoData = () => {
    setState({
      user: INITIAL_USER,
      members: INITIAL_MEMBERS,
      tasks: INITIAL_TASKS,
      settings: INITIAL_SETTINGS,
      notifications: INITIAL_NOTIFICATIONS,
    });
  };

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
    signOut,
    resetDemoData,
  };
}
