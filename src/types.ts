export type TaskCategory = 'Habits' | 'Chores' | 'Errands' | 'Health';

export type ScheduleType = 'one_time' | 'recurring' | 'biweekly';

export type VisibilityFilter = 'All' | 'Shared' | 'Private';

export type AppScreen = 'dashboard' | 'new-task' | 'tasks' | 'habits' | 'account-access';

export type MemberRelation = 'Owner' | 'Family' | 'Friend';
export type MemberRole = 'owner' | 'editor' | 'viewer';
export type MemberStatus = 'invited' | 'active' | 'removed';
export type AssigneeType = 'member' | 'household';
export type TaskStatus = 'active' | 'archived';
export type Visibility = 'shared' | 'private';
export type OccurrenceStatus = 'pending' | 'done' | 'skipped' | 'missed';
export type NotificationType = 'assigned' | 'reminder' | 'missed' | 'invite';

export interface HouseholdMember {
  id: string;
  householdId?: string;
  householdName?: string;
  userId?: string;
  displayName: string;
  name: string;
  relation: MemberRelation;
  role?: MemberRole;
  status?: MemberStatus;
  linked?: boolean;
  invitedEmail?: string;
  invitedPhone?: string;
  avatarUrl?: string;
  email?: string;
  joinedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TaskSchedule {
  type: ScheduleType;
  startDate: string;
  endDate?: string;
  allDay: boolean;
  timeOfDay?: string;
  daysOfWeek?: number[];
  intervalWeeks?: 1 | 2;
  timezone: string;
}

export interface TaskReminder {
  enabled: boolean;
  leadMinutes: number;
}

export interface TaskAssignee {
  type: AssigneeType;
  memberId?: string;
}

export interface RoutineTask {
  id: string;
  householdId?: string;
  title: string;
  notes?: string;
  category: TaskCategory;
  createdByMemberId?: string;
  assignee: TaskAssignee | string;
  visibility?: Visibility;
  schedule?: TaskSchedule;
  reminder?: TaskReminder;
  escalateIfMissed?: boolean;
  status?: TaskStatus;
  // Legacy fields for backward compatibility with existing UI
  assigneeName?: string;
  scheduleType?: ScheduleType;
  timing?: string;
  subtitle?: string;
  isPrivate?: boolean;
  completed?: boolean;
  streakDays?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface TaskOccurrence {
  id: string;
  taskId: string;
  householdId: string;
  assigneeMemberId: string;
  dueDate: string;
  dueAt: string;
  status: OccurrenceStatus;
  completedByMemberId?: string;
  completedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface MemberStat {
  id: string;
  memberId: string;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate?: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: NotificationType;
  taskId?: string;
  occurrenceId?: string;
  channel: string;
  sentAt: string;
  readAt?: string;
  read?: boolean;
  // Legacy fields
  title?: string;
  detail?: string;
  timeAgo?: string;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  phone?: string;
  passwordHash?: string;
  authProvider?: 'email' | 'google';
  avatarUrl?: string;
  timezone: string;
  settings: AppSettings;
  signedIn: boolean;
  token?: string;
}

export interface AppSettings {
  notificationsEnabled: boolean;
  privateTaskLock: boolean;
  lockPinHash?: string;
  // Legacy fields
  taskReminders?: boolean;
  familyAlerts?: boolean;
  quietHours?: string;
  cameraAccess?: boolean;
  microphoneAccess?: boolean;
  biweeklySync?: boolean;
}

export interface Household {
  id: string;
  name: string;
  ownerUserId: string;
  inviteCode: string;
  createdAt: string;
}

export interface NewTaskInput {
  title: string;
  category: TaskCategory;
  assigneeType: AssigneeType;
  assigneeMemberId?: string;
  assigneeName?: string;
  visibility: Visibility;
  scheduleType: ScheduleType;
  startDate: string;
  endDate?: string;
  allDay: boolean;
  timeOfDay?: string;
  daysOfWeek?: number[];
  intervalWeeks?: 1 | 2;
  timezone: string;
  reminderEnabled: boolean;
  reminderLeadMinutes: number;
  escalateIfMissed: boolean;
  notes?: string;
}

export interface AppLayoutProps {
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
  addTask: (input: NewTaskInput) => any;
  updateTask: (id: string, updates: any) => void;
  deleteTask: (id: string) => void;
  inviteMember: (name: string, relation: MemberRelation, email?: string) => any;
  removeMember: (id: string) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  signIn: (email: string, password: string) => void;
  signOut: () => void;
  handleCreateTask: (input: NewTaskInput) => void;
  handleSignOut: () => void;
  handleInviteMember: (name: string, relation: MemberRelation, email?: string) => void;
}
