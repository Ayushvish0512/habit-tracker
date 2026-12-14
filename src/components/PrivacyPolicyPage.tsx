import { Link } from 'react-router-dom';

const UPDATED = 'December 14, 2026';

const SECTIONS = [
  {
    title: '1. Information we collect',
    body: [
      'Account information: your name and email address when you sign up or sign in.',
      'Household information: display names, relationships (e.g. Family, Friend, Owner), roles, optional avatar URLs, and the email addresses you use to invite other members.',
      'Task information: task titles, categories, schedules, reminders, notes, and visibility settings that you create or that household members assign to you.',
      'Notification information: in-app notifications generated from household activity (assignments, completions, reminders).',
      'Technical information: standard server logs (such as IP address and request timestamps) needed to operate and secure the service, and a session cookie used to keep you signed in.',
    ],
  },
  {
    title: '2. How your password is stored',
    body: [
      'Your password is never stored in plain text. When you sign up, it is hashed with bcrypt (a one-way hashing algorithm) before being saved in our database, and we cannot recover the original password from the hash.',
      'Passwords are sent only when you sign in or sign up, over an encrypted (HTTPS) connection. After a successful sign-in, your browser receives an httpOnly session cookie containing a signed token; the token cannot be read by JavaScript on the page, which reduces the risk of it being stolen by malicious scripts.',
      'Demo accounts use a shared demo password and are meant only for trying out the app — please do not use a real password you care about.',
    ],
  },
  {
    title: '3. How we use your information',
    body: [
      'To operate RoutineSync: authenticate you, sync your tasks and household members across devices, and show reminders and notifications.',
      'To keep your household in sync: when a member creates, completes, or updates a shared task, the other members of that household can see the change.',
      'To secure the service: prevent abuse, detect suspicious sign-in activity, and debug errors.',
      'We do not sell your personal information, and we do not use it for advertising.',
    ],
  },
  {
    title: '4. Sharing within your household',
    body: [
      'RoutineSync is designed for sharing tasks inside a household. When you create a household and invite members, those members can see the tasks and household details you choose to share with them.',
      'Each task has a visibility setting. Tasks marked "private" are only visible to you; tasks marked "shared" are visible to household members according to their role.',
      'Invited members are stored with a pending/invited status until they join. You can remove a member at any time from Account Access; removed members lose access to household data.',
      'We do not share your data with third parties except the service providers that host our database and application (for example, our MongoDB database and application hosting).',
    ],
  },
  {
    title: '5. Cookies',
    body: [
      'We use a single essential cookie: an httpOnly authentication token set at sign-in that keeps you signed in between page loads. Blocking cookies will prevent sign-in from working.',
      'We do not use advertising or cross-site tracking cookies.',
    ],
  },
  {
    title: '6. Where your data is stored',
    body: [
      'Your account, household, task, occurrence, and notification data is stored in a MongoDB database operated by our backend service. Data is kept while your account is active so your tasks continue to sync.',
    ],
  },
  {
    title: '7. Your choices and rights',
    body: [
      'You can update your display name, remove members, delete tasks, and sign out at any time from within the app.',
      'To request deletion of your account and associated data, contact us at the address below and we will remove it.',
      'You may also request a copy of the personal information we hold about you.',
    ],
  },
  {
    title: '8. Contact',
    body: [
      'Questions about this policy? Email us at privacy@routinesync.app. This page may be updated from time to time; the "last updated" date above reflects the latest version.',
    ],
  },
];

export function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-6">
      <div className="max-w-3xl mx-auto w-full flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-primary text-on-primary">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">hub</span>
            </span>
            <span className="font-title text-[16px] leading-[22px] font-semibold tracking-[-0.1px] text-ink">RoutineSync</span>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:opacity-80 active:scale-[0.98] transition-all"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
            Home
          </Link>
        </div>

        <article className="bg-surface border border-line rounded-2xl p-6 flex flex-col gap-6">
          <header className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold text-ink">Privacy Policy</h1>
            <p className="text-sm text-ink-2">Last updated: {UPDATED}</p>
            <p className="text-sm text-ink-2 leading-relaxed">
              RoutineSync helps households plan shared routines and tasks together. This policy explains
              what information we collect, how passwords are stored, how sharing within a household works,
              and the choices you have.
            </p>
          </header>

          {SECTIONS.map((section) => (
            <section key={section.title} className="flex flex-col gap-2">
              <h2 className="font-title text-[16px] leading-[22px] font-semibold text-ink">{section.title}</h2>
              <ul className="flex flex-col gap-1.5">
                {section.body.map((line, i) => (
                  <li key={i} className="text-sm text-ink-2 leading-relaxed flex gap-2">
                    <span className="material-symbols-outlined text-[16px] text-primary shrink-0 mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </article>

        <p className="text-xs text-ink-2 text-center">
          RoutineSync demo build. This policy describes the current implementation (bcrypt password hashing,
          httpOnly session cookie, MongoDB storage, household-scoped sharing).
        </p>
      </div>
    </div>
  );
}
