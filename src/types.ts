export type TaskCategory = 'Habits' | 'Chores' | 'Errands' | 'Health';

export type ScheduleType = 'One-time' | 'Recurring' | 'Biweekly';

export type VisibilityFilter = 'All' | 'Shared' | 'Private';

export type AppScreen = 'dashboard' | 'new-task' | 'tasks' | 'habits' | 'account-access';

export interface HouseholdMember {
  id: string;
  name: string;
  relation: 'Owner' | 'Family' | 'Friend';
  avatarUrl?: string;
  email?: string;
}

export interface RoutineTask {
  id: string;
  title: string;
  category: TaskCategory;
  assignee: string;
  scheduleType: ScheduleType;
  timing: string;
  subtitle: string;
  isPrivate: boolean;
  completed: boolean;
  streakDays?: number;
  createdAt: string;
}

export interface AppSettings {
  taskReminders: boolean;
  familyAlerts: boolean;
  quietHours: string;
  cameraAccess: boolean;
  microphoneAccess: boolean;
  privateTaskLock: boolean;
  biweeklySync: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timeAgo: string;
  read: boolean;
}

export interface UserSession {
  signedIn: boolean;
  email: string;
  name: string;
  avatarUrl: string;
}
