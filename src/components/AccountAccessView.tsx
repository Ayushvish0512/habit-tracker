import { useState } from 'react';
import { DESIGN_IMAGES } from '../data/initialData';
import { HouseholdMember, UserSession } from '../types';
import { ResilientImage } from './ResilientImage';

interface AccountAccessViewProps {
  user: UserSession;
  members: HouseholdMember[];
  onSignIn: (email: string) => void;
  onSignOut: () => void;
  onInviteMember: (name: string, relation: 'Family' | 'Friend') => void;
  onRemoveMember: (id: string) => void;
  onBackToDashboard: () => void;
}

export function AccountAccessView({
  user,
  members,
  onSignIn,
  onSignOut,
  onInviteMember,
  onRemoveMember,
  onBackToDashboard,
}: AccountAccessViewProps) {
  const [email, setEmail] = useState(user.email || 'alex@routinesync.app');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [authMessage, setAuthMessage] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteRelation, setInviteRelation] = useState<'Family' | 'Friend'>('Family');

  const sharedMembers = members.filter((m) => m.relation !== 'Owner');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setAuthMessage('Enter a valid email address.');
      return;
    }
    setAuthMessage('');
    onSignIn(email);
    onBackToDashboard();
  };

  const handlePasskey = () => {
    setAuthMessage('Passkey verified. Signing in...');
    onSignIn(email || 'alex@routinesync.app');
    onBackToDashboard();
  };

  const handleForgotPassword = () => {
    setAuthMessage(`Reset instructions sent to ${email || 'alex@routinesync.app'}.`);
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim()) return;
    onInviteMember(inviteName, inviteRelation);
    setInviteName('');
    setInviteOpen(false);
  };

  return (
    <div
      className={
        user.signedIn
          ? 'flex flex-col gap-6'
          : 'min-h-screen bg-background px-4 py-6 flex flex-col justify-center'
      }
    >
      <div
        className={
          user.signedIn
            ? 'w-full flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:gap-6 lg:items-start'
            : 'max-w-[390px] lg:max-w-4xl mx-auto w-full flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:items-start'
        }
      >
        {/* Left Column: Brand, Editorial Hero, and Auth Card */}
        <div className="flex flex-col gap-5">
          {/* Brand & Editorial Hero */}
          <header className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-primary text-on-primary">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    sync_saved_locally
                  </span>
                </span>
                <span className="font-title text-[16px] leading-[22px] font-semibold tracking-[-0.1px] text-ink">
                  RoutineSync
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-label text-[12px] leading-4 font-semibold px-3 py-1 rounded-full bg-surface border border-line text-ink-2">
                  Family &amp; Self
                </span>
                {user.signedIn && (
                  <button
                    type="button"
                    onClick={onBackToDashboard}
                    className="lg:hidden font-label text-[12px] font-semibold px-3 py-1 rounded-full bg-primary-soft text-on-primary-soft border border-primary/30 cursor-pointer"
                  >
                    Dashboard
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              <ResilientImage
                src={DESIGN_IMAGES.authHero}
                alt="Sunlit home desk with daily planner and coffee mug"
                variant="banner"
                fallbackText="RoutineSync · Sunlit Daily Planner"
                className="w-full h-36 lg:h-44 object-cover"
              />
            </div>

            <div className="flex flex-col gap-1">
              <h1 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.4px] text-ink text-balance">
                Welcome to RoutineSync
              </h1>
              <p className="font-body text-[14px] leading-5 text-ink-2 text-pretty">
                {user.signedIn
                  ? `Signed in as ${user.name} (${user.email})`
                  : 'Sign in to manage shared household routines'}
              </p>
            </div>
          </header>

          {/* Auth Form Card */}
          <section aria-label="Sign in">
            <article className="bg-surface text-on-surface border border-line rounded-2xl p-4 shadow-sm flex flex-col gap-4">
              <form onSubmit={handleAuthSubmit} className="flex flex-col gap-3">
                {/* Email Input */}
                <label className="w-full flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                    Email address
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[20px] text-ink-2 absolute left-3 pointer-events-none"
                    >
                      mail
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      inputMode="email"
                      className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-lg bg-surface-2 text-ink placeholder:text-ink-2 border border-line text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
                    />
                  </div>
                </label>

                {/* Password Input */}
                <label className="w-full flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                      Password
                    </span>
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="font-label text-[12px] leading-4 font-medium text-ink-2 hover:text-primary underline-offset-2 hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[20px] text-ink-2 absolute left-3 pointer-events-none"
                    >
                      lock
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      className="w-full min-h-[44px] pl-10 pr-11 py-2 rounded-lg bg-surface-2 text-ink placeholder:text-ink-2 border border-line text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label="Toggle password visibility"
                      className="absolute right-1.5 inline-flex items-center justify-center w-9 h-9 rounded-full text-ink-2 hover:text-ink cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </label>

                {authMessage && (
                  <p className="font-label text-[12px] text-primary bg-primary-soft/60 border border-primary/20 rounded-lg px-3 py-2">
                    {authMessage}
                  </p>
                )}

                {/* Primary Sign In */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary transition-all duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
                >
                  <span className="font-label text-[14px] leading-5 font-semibold">
                    {user.signedIn ? 'Switch / Continue as User' : 'Sign In'}
                  </span>
                </button>
              </form>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-line" />
                <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                  or continue with
                </span>
                <div className="h-px flex-1 bg-line" />
              </div>

              <button
                type="button"
                onClick={handlePasskey}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-surface-2 text-ink border border-line transition-colors duration-150 hover:bg-primary-soft cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  passkey
                </span>
                <span className="font-label text-[14px] leading-5 font-semibold">
                  Continue with Passkey
                </span>
              </button>

              {user.signedIn && (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="w-full min-h-[40px] rounded-full border border-line text-danger font-label text-[13px] font-semibold hover:bg-primary-soft/30 transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              )}
            </article>
          </section>
        </div>

        {/* Right Column: Shared Profile Access Management */}
        <div className="flex flex-col gap-4">
          <section aria-label="Shared Profile Access">
            <article className="bg-surface text-on-surface border border-line rounded-2xl p-4 flex flex-col gap-3">
              <header className="flex items-center justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <h2 className="font-title text-[16px] leading-[22px] font-semibold tracking-[-0.1px] text-ink">
                    Shared Profile Access
                  </h2>
                  <p className="font-label text-[12px] leading-4 font-medium text-ink-2">
                    Family &amp; Friends can add tasks to your schedule
                  </p>
                </div>
                <div className="flex -space-x-2 shrink-0">
                  {members.slice(0, 4).map((member) => (
                    <ResilientImage
                      key={member.id}
                      src={member.avatarUrl}
                      alt={member.name}
                      fallbackText={member.name}
                      className="w-8 h-8 rounded-full object-cover border-2 border-surface text-[11px]"
                    />
                  ))}
                </div>
              </header>

              <div className="flex flex-wrap items-center gap-2">
                {sharedMembers.map((member) => (
                  <span
                    key={member.id}
                    className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full bg-surface-2 text-ink border border-line"
                  >
                    <span className="font-label text-[12px] leading-4 font-semibold">
                      {member.name} ({member.relation})
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveMember(member.id)}
                      aria-label={`Remove ${member.name}`}
                      className="inline-flex items-center justify-center w-5 h-5 rounded-full text-ink-2 hover:text-ink cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">close</span>
                    </button>
                  </span>
                ))}

                <button
                  type="button"
                  onClick={() => setInviteOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 min-h-[32px] rounded-full bg-primary-soft text-on-primary-soft border border-line hover:opacity-90 transition-opacity duration-150 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    person_add
                  </span>
                  <span className="font-label text-[12px] leading-4 font-semibold">
                    Invite Member
                  </span>
                </button>
              </div>

              {inviteOpen && (
                <form
                  onSubmit={handleInviteSubmit}
                  className="p-3 rounded-xl bg-surface-2 border border-line flex flex-col gap-2.5"
                >
                  <div className="grid grid-cols-[1fr_110px] gap-2">
                    <input
                      type="text"
                      value={inviteName}
                      onChange={(e) => setInviteName(e.target.value)}
                      placeholder="Member name (e.g. Priya)"
                      required
                      className="min-h-[40px] px-3 py-1.5 rounded-lg bg-surface text-ink border border-line text-[13px] focus:outline-none focus:border-primary"
                    />
                    <select
                      value={inviteRelation}
                      onChange={(e) => setInviteRelation(e.target.value as 'Family' | 'Friend')}
                      aria-label="Member relationship"
                      className="min-h-[40px] px-2.5 py-1.5 rounded-lg bg-surface text-ink border border-line text-[13px] focus:outline-none focus:border-primary"
                    >
                      <option value="Family">Family</option>
                      <option value="Friend">Friend</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setInviteOpen(false)}
                      className="px-3 py-1.5 rounded-full font-label text-[12px] font-semibold text-ink-2 hover:text-ink cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-full bg-primary text-on-primary font-label text-[12px] font-semibold hover:opacity-90 cursor-pointer"
                    >
                      Send Invite
                    </button>
                  </div>
                </form>
              )}

              <footer className="pt-2 border-t border-line flex items-center justify-between gap-2">
                <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                  Private tasks stay visible only to you
                </span>
                <span
                  className="material-symbols-outlined text-[18px] text-success"
                  aria-hidden="true"
                >
                  verified_user
                </span>
              </footer>
            </article>
          </section>

          {/* Quick Household Profile Switcher */}
          <section
            aria-label="Quick Profile Switch"
            className="bg-surface border border-line rounded-2xl p-4 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-title text-[15px] font-semibold text-ink">
                Switch Household Profile
              </h2>
              <span className="font-label text-[12px] text-ink-2">Instant demo switch</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {members.map((member) => {
                const isCurrent = user.signedIn && user.name === member.name;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => {
                      onSignIn(member.email || `${member.name.toLowerCase()}@routinesync.app`);
                      onBackToDashboard();
                    }}
                    className={`p-2.5 rounded-xl border flex items-center gap-2.5 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-primary-soft border-primary text-on-primary-soft'
                        : 'bg-surface-2 border-line text-ink hover:bg-primary-soft/50'
                    }`}
                  >
                    <ResilientImage
                      src={member.avatarUrl}
                      alt={member.name}
                      fallbackText={member.name}
                      className="w-8 h-8 rounded-full object-cover border border-surface shrink-0 text-[11px]"
                    />
                    <div className="min-w-0">
                      <div className="font-label text-[13px] font-semibold truncate">
                        {member.name}
                      </div>
                      <div className="font-label text-[11px] text-ink-2">{member.relation}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
