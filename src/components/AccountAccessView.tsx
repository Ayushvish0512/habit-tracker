import { useState } from 'react';
import { DESIGN_IMAGES } from '../data/initialData';
import { HouseholdMember, UserSession } from '../types';
import { ResilientImage } from './ResilientImage';

interface AccountAccessViewProps {
  user: UserSession;
  members: HouseholdMember[];
  onSignOut: () => void;
  onInviteMember: (name: string, relation: 'Family' | 'Friend', email: string) => void;
  onRemoveMember: (id: string) => void;
  onBackToDashboard: () => void;
}

export function AccountAccessView({
  user,
  members,
  onSignOut,
  onInviteMember,
  onRemoveMember,
  onBackToDashboard,
}: AccountAccessViewProps) {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRelation, setInviteRelation] = useState<'Family' | 'Friend'>('Family');

  const isLinkedMember = (m: HouseholdMember) => m.linked ?? (m.status === 'active' && !!m.userId);
  const sharedMembers = members.filter((m) => m.relation !== 'Owner');
  const linkedMembers = members.filter(isLinkedMember);
  const switcherMembers: HouseholdMember[] = [];
  for (const m of linkedMembers) {
    const key = m.email || m.name;
    const idx = switcherMembers.findIndex((x) => (x.email || x.name) === key);
    if (idx === -1) {
      switcherMembers.push(m);
    } else if (m.relation === 'Owner' && switcherMembers[idx].relation !== 'Owner') {
      switcherMembers[idx] = m;
    }
  }

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;
    onInviteMember(inviteName, inviteRelation, inviteEmail.trim());
    setInviteName('');
    setInviteEmail('');
    setInviteOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="w-full flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:gap-6 lg:items-start">
        {/* Left Column: Brand, Editorial Hero, and User Profile Card */}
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
                Welcome back, {user.name}
              </h1>
              <p className="font-body text-[14px] leading-5 text-ink-2 text-pretty">
                Signed in as {user.email}
              </p>
            </div>
          </header>

          {/* User Profile Card */}
          <section aria-label="Your Profile">
            <article className="bg-surface text-on-surface border border-line rounded-2xl p-4 shadow-sm flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <ResilientImage
                  src={user.avatarUrl}
                  alt={user.name}
                  fallbackText={user.name}
                  className="w-12 h-12 rounded-full object-cover border border-surface"
                />
                <div className="flex-1 min-w-0">
                  <h2 className="font-title text-[16px] leading-[22px] font-semibold tracking-[-0.1px] text-ink truncate">
                    {user.name}
                  </h2>
                  <p className="font-label text-[12px] leading-4 font-medium text-ink-2 truncate">
                    {user.email}
                  </p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft text-[11px] font-label font-medium mt-1">
                    Owner
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onSignOut}
                className="w-full min-h-[40px] rounded-full border border-line text-danger font-label text-[13px] font-semibold hover:bg-primary-soft/30 transition-colors cursor-pointer"
              >
                Sign Out
              </button>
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
                    title={`${member.email || member.invitedEmail || member.name}${member.householdName ? ` · ${member.householdName}` : ''}`}
                    className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full bg-surface-2 text-ink border border-line"
                  >
                    <span className="font-label text-[12px] leading-4 font-semibold">
                      {member.name} ({member.relation})
                    </span>
                    <span
                      className={`font-label text-[10px] leading-4 px-1.5 py-0.5 rounded-full ${
                        isLinkedMember(member)
                          ? 'bg-primary-soft text-on-primary-soft'
                          : 'text-ink-2 border border-line'
                      }`}
                    >
                      {isLinkedMember(member) ? 'Linked' : 'Pending invite'}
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
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="Their RoutineSync account email"
                    required
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-surface text-ink border border-line text-[13px] focus:outline-none focus:border-primary"
                  />
                  <p className="font-label text-[11px] leading-4 text-ink-2">
                    Links instantly as a household member if that email already has an account. Otherwise it stays
                    “Pending invite” until they sign up with that email.
                  </p>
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
              <span className="font-label text-[12px] text-ink-2">Linked accounts only</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {switcherMembers.map((member) => {
                const isCurrent = member.email ? member.email === user.email : user.name === member.name;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => {
                      if (!isCurrent) {
                        onSignOut();
                        // ProtectedRoute will redirect to /signin where user can pick another account
                      }
                    }}
                    disabled={isCurrent}
                    className={`p-2.5 rounded-xl border flex items-center gap-2.5 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-primary-soft border-primary text-on-primary-soft cursor-default'
                        : 'bg-surface-2 border-line text-ink hover:bg-primary-soft/50'
                    }`}>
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
                      <div className="font-label text-[11px] text-ink-2 truncate">{member.relation}</div>
                      {member.email && (
                        <div className="font-label text-[11px] text-ink-2 truncate">{member.email}</div>
                      )}
                      {member.householdName && (
                        <div className="font-label text-[11px] text-ink-2 truncate">{member.householdName}</div>
                      )}
                    </div>
                    {isCurrent && (
                      <span className="ml-auto font-label text-[11px] text-primary font-medium">Current</span>
                    )}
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