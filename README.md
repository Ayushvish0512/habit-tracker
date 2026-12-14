# RoutineSync Frontend (habit-tracker)

React + Vite + TypeScript single-page app for the RoutineSync household habit/task tracker. It talks to the Python backend (`habit-sync`, FastAPI + MongoDB) through **same-origin `/api/*` requests** — the backend URL is hidden behind a proxy in both development and production.

```
Browser ──► habit-tracker (Netlify in prod / Vite dev locally)
              │  fetch('/api/...', { credentials: 'include' })
              ▼
        Proxy:  Vite dev proxy → http://localhost:5000      (local)
                Netlify redirect → https://habit-sync-noii.onrender.com  (prod)
              ▼
        FastAPI backend (habit-sync) ──► MongoDB
```

## How frontend and backend stay in sync

- `src/services/api.ts` is the single API client. Every call uses a relative path (`/api/auth/signin`, `/api/tasks`, …) with `credentials: 'include'` so the httpOnly auth cookie set by the backend is sent on each request.
- By default `API_BASE` is empty, so requests are same-origin and go through the proxy. Set `VITE_API_URL` only if you want the browser to call a backend URL directly (skips the proxy).
- Proxies: Vite (`vite.config.ts` → `http://localhost:5000` for `/api` and `/health`) for local dev; Netlify (`netlify.toml` redirects `/api/*` and `/health` → the Render service) in production. To change the backend host, update the Netlify redirect target (and the Vite proxy target for local dev).
- Response shapes mirror the backend documents with `id` fields (`RoutineTask`, `HouseholdMember`, `NotificationItem`, `TaskOccurrence`, `UserSession` in `src/types.ts`). Note the frontend also keeps **legacy convenience fields** on tasks/notifications/settings (`assigneeName`, `scheduleType`, `timing`, `subtitle`, …) for older UI components; `useRoutineStore` derives them from the canonical fields when creating/updating.

## State & data flow (`src/hooks/useRoutineStore.ts`)

The store is the hub of the app:

1. **Session restore** — on load it calls `GET /api/auth/me`; the backend resolves the user from the auth cookie. Failure ⇒ signed-out (sign-in page).
2. **Sign-in** — `api.auth.signin` / `demoSignin` return `{user, token}` and set the cookie; the store keeps the user (and token) in memory.
3. **Load** — after sign-in it fetches members, tasks, and notifications (`GET /api/members`, `/api/tasks`, `/api/notifications`). Errors are swallowed so the UI still renders.
4. **Mutations are optimistic** — add/toggle/delete task, invite/remove member, mark notification read all update local state immediately, then fire the matching API call in the background (`.catch(() => {})`). This keeps the UI instant even if the free-tier backend is waking up.

## File responsibilities

| File | Responsibility |
| --- | --- |
| `src/main.tsx` | Entry point; mounts `<App/>`. |
| `src/App.tsx` | Router (`/`, `/signin`, `/dashboard`, `/tasks`, `/habits`, `/new-task`, `/account`, `/settings`, `/wakeup`, `/privacy`, `*`) plus `ProtectedRoute`/`PublicRoute` guards and the modals/drawer wiring. |
| `src/types.ts` | Shared types mirroring backend documents (users, households, members, tasks, occurrences, notifications, settings, `NewTaskInput`). |
| `src/services/api.ts` | Typed fetch client for every backend endpoint (auth, households, members, tasks, occurrences, notifications). |
| `src/hooks/useRoutineStore.ts` | Central state: session restore, sign-in/out, loading lists, optimistic mutations + background sync. |
| `src/data/initialData.ts` | Design avatar/hero image URLs (used). Older seed exports (`INITIAL_*`) are legacy and unused. |
| `src/components/HomePage.tsx` | Public landing page (hero, features, demo dashboard entry, privacy footer link). |
| `src/components/SignInPage.tsx` | Sign-in form + one-tap demo accounts. |
| `src/components/DashboardView.tsx` | Dashboard (today's tasks, streaks, member shortcuts). |
| `src/components/TasksView.tsx`, `NewTaskView.tsx`, `TaskDetailModal.tsx` | Task list, create-task form, task detail/edit modal. |
| `src/components/HabitsView.tsx` | Habits/streak views (weekly history). |
| `src/components/AccountAccessView.tsx` | Household profile sharing: member list, invite form, remove member. |
| `src/components/NotificationsModal.tsx` | In-app notifications list and mark-read. |
| `src/components/AppShell.tsx`, `AppSettingsDrawer.tsx`, `CategoryBadge.tsx`, `ResilientImage.tsx` | Layout shell, settings drawer, category pill, image-with-fallback. |
| `src/components/ServerWakeup.tsx` | `/wakeup` page: pings `/health` (through the proxy) until the Render free-tier backend is awake. |
| `src/components/PrivacyPolicyPage.tsx` | `/privacy` page (see below). |
| `src/components/NotFoundPage.tsx` | 404 page. |
| `vite.config.ts` | Vite config incl. dev proxy (`/api`, `/health` → backend) and the asset-copy build plugin. |
| `netlify.toml` | Netlify build + production proxy redirects to Render + SPA fallback. |

## MongoDB (from the frontend's side)

The frontend never connects to MongoDB directly. All data lives in the backend's MongoDB collections (`users`, `households`, `household_members`, `tasks`, `task_occurrences`, `notifications`) and reaches the UI only through the API above. Document `_id`s arrive as string `id`s.

## Profile sharing

- **Households & members**: signup creates your household with you as owner. In **Account Access** you can invite members (name, relation, email) and remove them; invited members show as `invited` until active.
- **Task visibility**: each task can be `private` (only you) or `shared` (household). The New Task form also lets you assign a task to a specific member or to the whole household.
- **Notifications**: household activity (assignments/completions) appears in the in-app notifications bell; marking read syncs to the backend.

## Passwords

Passwords are handled only by the sign-in/sign-up forms and sent once to the backend over HTTPS. The backend stores them **bcrypt-hashed**; the browser afterwards only holds an **httpOnly session cookie** (set by the backend, unreadable by JavaScript) — no password or token is kept in `localStorage`. See the backend README (`habit-sync`) for hashing/token details, and the in-app **Privacy Policy** (`/privacy`) for the full description.

## Privacy policy

Route `/privacy` (`src/components/PrivacyPolicyPage.tsx`), linked from the home-page footer. It documents what is collected, bcrypt password storage, household sharing, cookies, MongoDB storage, and user rights/contact.

## Run locally

Prerequisites: Node.js, and the backend running on port 5000 (see `habit-sync/README.md`) — the local backend uses the same Atlas database as Render production (there is no local MongoDB), so accounts/data are identical in dev and prod.

```bash
npm install
npm run dev        # http://localhost:3000 — /api/* is proxied to :5000
npm run lint       # tsc --noEmit
npm run build      # production build to dist/
```

## Hosting on Netlify

`netlify.toml` builds with `npm run build`, publishes `dist/`, and proxies `/api/*` + `/health` to the Render backend (`https://habit-sync-noii.onrender.com`) with an SPA fallback — so `VITE_API_URL` is not needed in production. If your Render URL changes, update the two redirect targets in `netlify.toml`. The backend's CORS `APP_URL` should be set to your Netlify site URL.
