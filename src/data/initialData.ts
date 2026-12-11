import {
  AppSettings,
  HouseholdMember,
  NotificationItem,
  RoutineTask,
  UserSession,
} from '../types';

export const DESIGN_IMAGES = {
  authHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrCwOU-n6Ypw1zdgipnY-LC5hAnPD2dL-Lfow5J73UfZfdnpI4JEVjHMummk7HD6Srr60AYV-utCLflMT1jfp0VigtNB6SFo5RnDjnoPE-1WxKQRcLeG9ld44d-ZgAkiJx3UvHPG3nLSQDReWgFnsX4ekeRlc0TlEgzv1EEv6qDMvN_JqhPhUL2oD22vRKlPtRHBdeRo7rs2VbL4dpquT4xK_Bgg5tRVdPl-7l5aD0R0cnJC',
  avatarAlex:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTDYOM_d2mluYs8RsfXYC14R4mccgA57AjFYZHFUerE078g_cwtGrD_JWk-mbmlPLJu3uffZxsN0iYWug2LRPWNWTOOS_lVFnb9ItZ8luY2CE7reAA_gZaOhsfjPoCcZXY3_naYs0cYShEaIz2-qeVSW5XxVg-O1er-gRomkePR2voGqcQ5KxhbgqHEjNspE7fLZbyRkiiHQS7w3VRdXt8OfrXYHLr7_RZ6rfUakqPR4WjXBw',
  avatarMaya:
    'https://lh3.googleusercontent.com/aida/ALJJyrCZg2ITvBkSmzg9j0Ue9csSvpD6g9C3Rx6N5fqaWrn5CAUXkrHSFwMXOQQsW0gknF7Sej8J20F3sOh2KU1Edcu-Zo3UIZQOoMmbA8L8kVDei5jHgyv-UAl2wPQtPcj53t-JILWd73VWRmckmbT3W5NkGcDNXhSV7mx7ai8IZq7g1w2PmVHHwLvnqiUuRE6IiYzAuTos6uYJBQZWl0XYFZNEcuvqKD8dsqEQ8rYTL99670zLVw',
  avatarSam:
    'https://lh3.googleusercontent.com/aida/ALJJyrAcBNq2ULSU8I57SVGbyXce5r0CgkKKcQ0hVeRvIBpyxKLfBEun-PQBOo9AxlRoysO4sZXYEDSWDV6JwHa0l9yy37ObHSfkzzDaSJEIWIU8nkm6D0QKZVn4tc_ShELQk1UCO9TzgpYV5aJ3Z6QSxmjUMMPm3wWfbCIVsG9hIDDC5O9WJcMRgDz1y5ppEhvIxVxWYbpeMsFUCrzEJ29b17A1Y1QnqoZ2kCT8cm4SmhAswA7H',
};

export const INITIAL_USER: UserSession = {
  signedIn: true,
  email: 'alex@routinesync.app',
  name: 'Alex',
  avatarUrl: DESIGN_IMAGES.avatarAlex,
};

export const INITIAL_MEMBERS: HouseholdMember[] = [
  {
    id: 'member-alex',
    name: 'Alex',
    relation: 'Owner',
    avatarUrl: DESIGN_IMAGES.avatarAlex,
    email: 'alex@routinesync.app',
  },
  {
    id: 'member-maya',
    name: 'Maya',
    relation: 'Family',
    avatarUrl: DESIGN_IMAGES.avatarMaya,
    email: 'maya@routinesync.app',
  },
  {
    id: 'member-sam',
    name: 'Sam',
    relation: 'Friend',
    avatarUrl: DESIGN_IMAGES.avatarSam,
    email: 'sam@routinesync.app',
  },
];

export const INITIAL_TASKS: RoutineTask[] = [
  {
    id: 'task-1',
    title: 'Morning Blood Pressure Pill',
    category: 'Health',
    assignee: 'Maya',
    scheduleType: 'Recurring',
    timing: '08:00 AM',
    subtitle: 'Assigned by Family · 08:00 AM · Daily',
    isPrivate: false,
    completed: true,
    streakDays: 12,
    createdAt: '2026-12-01T08:00:00Z',
  },
  {
    id: 'task-2',
    title: 'Book Flight Tickets to Mumbai',
    category: 'Errands',
    assignee: 'Alex',
    scheduleType: 'One-time',
    timing: 'Due today',
    subtitle: 'Self (Private) · Due today · Trip prep',
    isPrivate: true,
    completed: false,
    createdAt: '2026-12-10T10:00:00Z',
  },
  {
    id: 'task-3',
    title: 'Read 20 Pages of Atomic Habits',
    category: 'Habits',
    assignee: 'Alex',
    scheduleType: 'Recurring',
    timing: '09:00 PM',
    subtitle: 'Daily habit tracker · 12-day streak',
    isPrivate: false,
    completed: true,
    streakDays: 12,
    createdAt: '2026-11-29T21:00:00Z',
  },
  {
    id: 'task-4',
    title: 'Bike Wash and Chain Lube',
    category: 'Chores',
    assignee: 'Sam',
    scheduleType: 'Biweekly',
    timing: 'Saturday 10:00 AM',
    subtitle: 'Shared with Friends · Saturday 10:00 AM',
    isPrivate: false,
    completed: false,
    createdAt: '2026-12-09T14:00:00Z',
  },
  {
    id: 'task-5',
    title: 'Dentist Checkup with Dr. Mehta',
    category: 'Health',
    assignee: 'Shared Household',
    scheduleType: 'One-time',
    timing: 'Monday 04:30 PM',
    subtitle: 'Family shared event · Monday 04:30 PM',
    isPrivate: false,
    completed: false,
    createdAt: '2026-12-08T16:30:00Z',
  },
];

export const INITIAL_SETTINGS: AppSettings = {
  taskReminders: true,
  familyAlerts: true,
  quietHours: '22:00 – 07:00',
  cameraAccess: true,
  microphoneAccess: false,
  privateTaskLock: true,
  biweeklySync: true,
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Maya updated Morning Blood Pressure Pill',
    detail: 'Marked complete for today at 08:05 AM',
    timeAgo: '1h ago',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Sam shared Bike Wash and Chain Lube',
    detail: 'Scheduled for Saturday 10:00 AM (Biweekly)',
    timeAgo: '3h ago',
    read: false,
  },
  {
    id: 'notif-3',
    title: '12 Active Days Streak reached',
    detail: 'Your daily reading and health habits are on track',
    timeAgo: 'Yesterday',
    read: true,
  },
];

export const WEEKLY_HABIT_HISTORY = [
  { day: 'Sat', completed: 4, total: 5 },
  { day: 'Sun', completed: 5, total: 5 },
  { day: 'Mon', completed: 4, total: 5 },
  { day: 'Tue', completed: 5, total: 5 },
  { day: 'Wed', completed: 4, total: 5 },
  { day: 'Thu', completed: 4, total: 5 },
  { day: 'Fri', completed: 2, total: 5 },
];
