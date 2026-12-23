import { useState } from 'react';
import { NewTaskInput } from '../types';
import { HouseholdMember, ScheduleType, TaskCategory, UserSession, AssigneeType, Visibility } from '../types';

interface NewTaskViewProps {
  user: UserSession;
  members: HouseholdMember[];
  onCreateTask: (input: NewTaskInput) => void;
  onCancel: () => void;
}

export function NewTaskView({
  user,
  members,
  onCreateTask,
  onCancel,
}: NewTaskViewProps) {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState<TaskCategory>('Errands');
  const [assigneeType, setAssigneeType] = useState<AssigneeType>('member');
  const [assigneeMemberId, setAssigneeMemberId] = useState<string>('');
  const [visibility, setVisibility] = useState<Visibility>('shared');
  const [scheduleType, setScheduleType] = useState<ScheduleType>('one_time');
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  });
  const [endDate, setEndDate] = useState<string>('');
  const [allDay, setAllDay] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState('14:00');
  const [daysOfWeek, setDaysOfWeek] = useState<number[]>([]);
  const [intervalWeeks, setIntervalWeeks] = useState<1 | 2>(1);
  const [timezone, setTimezone] = useState('Asia/Kolkata');
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderLeadMinutes, setReminderLeadMinutes] = useState(10);
  const [escalateIfMissed, setEscalateIfMissed] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }
    setError('');
    const input: NewTaskInput = {
      title: title.trim(),
      notes: notes.trim() || undefined,
      category,
      assigneeType,
      assigneeMemberId: assigneeMemberId || undefined,
      visibility,
      scheduleType,
      startDate,
      endDate: endDate || undefined,
      allDay,
      timeOfDay: allDay ? undefined : timeOfDay,
      daysOfWeek: scheduleType === 'recurring' && daysOfWeek.length > 0 ? daysOfWeek : undefined,
      intervalWeeks: scheduleType === 'biweekly' ? intervalWeeks : undefined,
      timezone,
      reminderEnabled,
      reminderLeadMinutes,
      escalateIfMissed,
    };
    onCreateTask(input);
  };

  return (
    <form
      onSubmit={handleSave}
      className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-6 lg:items-start"
    >
      <section aria-label="New Task Setup">
        <article className="bg-surface text-on-surface border border-line rounded-2xl p-4 lg:p-5 flex flex-col gap-4">
          <header className="flex items-center justify-between border-b border-line pb-2.5">
            <h2 className="font-title text-[16px] leading-[22px] font-semibold tracking-[-0.1px] text-ink">
              New Task Setup
            </h2>
          </header>

          <div className="flex flex-col gap-4">
            <label className="w-full flex flex-col gap-1">
              <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                Task Title
              </span>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. Morning Blood Pressure Pill"
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink placeholder:text-ink-2 border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
              />
              {error ? (
                <span className="font-label text-[12px] leading-4 font-medium text-danger">
                  {error}
                </span>
              ) : (
                <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                  What needs to be done
                </span>
              )}
            </label>

            <label className="w-full flex flex-col gap-1">
              <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                Notes
              </span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Additional details about this task"
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink placeholder:text-ink-2 border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
              />
            </label>

            <label className="w-full flex flex-col gap-1">
              <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                Category
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
              >
                <option value="Errands">Errands</option>
                <option value="Habits">Habits</option>
                <option value="Chores">Chores</option>
                <option value="Health">Health</option>
              </select>
            </label>

            <label className="w-full flex flex-col gap-1">
              <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                Assignee
              </span>
              <select
                value={assigneeType}
                onChange={(e) => {
                  setAssigneeType(e.target.value as AssigneeType);
                  if (e.target.value === 'household') setAssigneeMemberId('');
                }}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
              >
                <option value="member">Specific Member</option>
                <option value="household">Shared Household</option>
              </select>
              {assigneeType === 'member' && (
                <select
                  value={assigneeMemberId}
                  onChange={(e) => setAssigneeMemberId(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface mt-2"
                >
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.displayName} ({member.relation})
                    </option>
                  ))}
                </select>
              )}
            </label>

            <label className="flex items-start gap-3 p-3 rounded-xl bg-surface-2 border border-line cursor-pointer">
              <input
                type="checkbox"
                checked={visibility === 'private'}
                onChange={(e) => setVisibility(e.target.checked ? 'private' : 'shared')}
                className="mt-0.5 w-5 h-5 rounded-sm border-line text-primary focus:ring-primary cursor-pointer shrink-0"
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[14px] leading-5 font-semibold text-ink">
                  Private Task
                </span>
                <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                  Keep hidden from shared profile
                </span>
              </div>
            </label>

            <label className="w-full flex flex-col gap-1">
              <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                Schedule Type
              </span>
              <select
                value={scheduleType}
                onChange={(e) => setScheduleType(e.target.value as ScheduleType)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
              >
                <option value="one_time">One-time</option>
                <option value="recurring">Recurring (daily/weekly)</option>
                <option value="biweekly">Biweekly</option>
              </select>
            </label>

            <label className="w-full flex flex-col gap-1">
              <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                Start Date
              </span>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
              />
            </label>

            {scheduleType !== 'one_time' && !allDay && (
              <>
                <label className="w-full flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                    Time of Day
                  </span>
                  <input
                    type="time"
                    value={timeOfDay}
                    onChange={(e) => setTimeOfDay(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
                  />
                </label>

                {scheduleType === 'recurring' && (
                  <label className="w-full flex flex-col gap-1">
                    <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                      Days of Week
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[0, 1, 2, 3, 4, 5, 6].map((d) => {
                        const label = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d];
                        const selected = daysOfWeek.includes(d);
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() => {
                              if (selected) {
                                setDaysOfWeek(daysOfWeek.filter((x) => x !== d));
                              } else {
                                setDaysOfWeek([...daysOfWeek, d]);
                              }
                            }}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium border transition-colors ${
                              selected
                                ? 'bg-primary text-white border-primary'
                                : 'bg-surface-2 text-ink border-line hover:bg-primary-soft'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </label>
                )}

                {scheduleType === 'biweekly' && (
                  <label className="w-full flex flex-col gap-1">
                    <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                      Every N Weeks
                    </span>
                    <select
                      value={intervalWeeks}
                      onChange={(e) => setIntervalWeeks((e.target.value === '2' ? 2 : 1) as 1 | 2)}
                      className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
                    >
                      <option value={1}>Every week</option>
                      <option value={2}>Every 2 weeks</option>
                    </select>
                  </label>
                )}
              </>
            )}

            {scheduleType !== 'one_time' && (
              <label className="w-full flex flex-col gap-1">
                <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                  End Date (optional)
                </span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink placeholder:text-ink-2 border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
                />
              </label>
            )}

            <label className="flex items-center gap-3 p-3 rounded-xl bg-surface-2 border border-line cursor-pointer">
              <input
                type="checkbox"
                checked={allDay}
                onChange={(e) => setAllDay(e.target.checked)}
                className="mt-0.5 w-5 h-5 rounded-sm border-line text-primary focus:ring-primary cursor-pointer shrink-0"
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[14px] leading-5 font-semibold text-ink">
                  All-day task
                </span>
                <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                  No specific time
                </span>
              </div>
            </label>
          </div>
        </article>
      </section>

      <section
        aria-label="Task actions"
        className="bg-surface border border-line rounded-2xl p-4 lg:p-5 flex flex-col gap-4 lg:sticky lg:top-28"
      >
        <div className="hidden lg:flex flex-col gap-2 pb-3 border-b border-line">
          <span className="font-label text-[12px] font-semibold text-ink-2">Summary</span>
          <p className="font-title text-[15px] font-semibold text-ink truncate">
            {title.trim() || 'Untitled Task'}
          </p>
          <p className="font-label text-[12px] text-ink-2 tabular-nums">
            {category} · {assigneeType} · {scheduleType} · {startDate}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-ink-2">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {visibility === 'private' ? 'lock' : 'notifications_active'}
            </span>
            <span className="font-label text-[12px] leading-4 font-semibold tabular-nums">
              1 Task
            </span>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="font-label text-[12px] leading-4 font-semibold text-ink-2 hover:text-ink px-3 py-1.5 min-h-[36px] rounded-full hover:bg-surface-2 transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary transition-all duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {visibility === 'private' ? 'check_circle' : 'notifications'}
          </span>
          <span className="font-label text-[14px] leading-5 font-semibold whitespace-nowrap">
            {visibility === 'private' ? 'Save Private Task' : 'Save & Notify Family'}
          </span>
        </button>
      </section>
    </form>
  );
}
