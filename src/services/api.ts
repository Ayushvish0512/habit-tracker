import {
  UserSession,
  HouseholdMember,
  RoutineTask,
  TaskOccurrence,
  NotificationItem,
  AppSettings,
  Household,
  NewTaskInput,
} from '../types';

// Empty by default: requests go to same-origin /api/* and are proxied to the
// backend (Vite dev proxy locally, Netlify redirect in production). Set
// VITE_API_URL only to call the backend directly (skips the proxy).
const API_BASE = import.meta.env.VITE_API_URL ?? '';

async function request(path: string, options: RequestInit = {}): Promise<Response> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
  });
  return res;
}

async function json<T>(res: Response): Promise<T> {
  const text = await res.text();
  if (!res.ok) {
    throw new Error(text || `Request failed with status ${res.status}`);
  }
  return text ? JSON.parse(text) : ({} as T);
}

export const api = {
  auth: {
    signup: (name: string, email: string, password: string) =>
      request('/api/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password }) }).then((r) => json<{ user: UserSession; token: string }>(r)),
    signin: (email: string, password: string) =>
      request('/api/auth/signin', { method: 'POST', body: JSON.stringify({ email, password }) }).then((r) => json<{ user: UserSession; token: string }>(r)),
    demoSignin: (email: string) =>
      request('/api/auth/demo-signin', { method: 'POST', body: JSON.stringify({ email }) }).then((r) => json<{ user: UserSession; token: string }>(r)),
    signout: () => request('/api/auth/signout', { method: 'POST' }).then((r) => json<{ ok: boolean }>(r)),
    me: () => request('/api/auth/me').then((r) => json<{ user: UserSession }>(r)),
  },
  households: {
    list: () => request('/api/households').then((r) => json<{ households: Household[] }>(r)),
    create: (name: string) => request('/api/households', { method: 'POST', body: JSON.stringify({ name }) }).then((r) => json<{ household: Household }>(r)),
    get: (id: string) => request(`/api/households/${id}`).then((r) => json<{ household: Household }>(r)),
  },
  members: {
    list: (householdId?: string) => {
      const qs = householdId ? `?householdId=${householdId}` : '';
      return request(`/api/members${qs}`).then((r) => json<{ members: HouseholdMember[] }>(r));
    },
    invite: (householdId: string, name: string, relation: string, email?: string) =>
      request('/api/members/invite', {
        method: 'POST',
        body: JSON.stringify({ householdId, name, relation, email }),
      }).then((r) => json<{ member: HouseholdMember }>(r)),
    update: (id: string, updates: { relation?: string; role?: string; status?: string }) =>
      request(`/api/members/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }).then((r) => json<{ member: HouseholdMember }>(r)),
    remove: (id: string) => request(`/api/members/${id}`, { method: 'DELETE' }).then((r) => json<{ ok: boolean }>(r)),
  },
  tasks: {
    list: (params?: { householdId?: string; status?: string; visibility?: string }) => {
      const qs = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : '';
      return request(`/api/tasks${qs}`).then((r) => json<{ tasks: RoutineTask[] }>(r));
    },
    create: (input: NewTaskInput) => request('/api/tasks', { method: 'POST', body: JSON.stringify(input) }).then((r) => json<{ task: RoutineTask }>(r)),
    get: (id: string) => request(`/api/tasks/${id}`).then((r) => json<{ task: RoutineTask }>(r)),
    update: (id: string, updates: Partial<RoutineTask>) =>
      request(`/api/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }).then((r) => json<{ task: RoutineTask }>(r)),
    remove: (id: string) => request(`/api/tasks/${id}`, { method: 'DELETE' }).then((r) => json<{ ok: boolean }>(r)),
  },
  occurrences: {
    list: (params?: { householdId?: string; assigneeMemberId?: string; dueDate?: string }) => {
      const qs = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : '';
      return request(`/api/occurrences${qs}`).then((r) => json<{ occurrences: TaskOccurrence[] }>(r));
    },
    update: (id: string, updates: { status?: string; completedByMemberId?: string }) =>
      request(`/api/occurrences/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }).then((r) => json<{ occurrence: TaskOccurrence }>(r)),
  },
  notifications: {
    list: () => request('/api/notifications').then((r) => json<{ notifications: NotificationItem[] }>(r)),
    markRead: (id: string) => request(`/api/notifications/${id}/read`, { method: 'PATCH' }).then((r) => json<{ notification: NotificationItem }>(r)),
  },
};
