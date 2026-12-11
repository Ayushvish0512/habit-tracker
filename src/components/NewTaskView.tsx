import { useState } from 'react';
import { NewTaskInput } from '../hooks/useRoutineStore';
import { HouseholdMember, ScheduleType, TaskCategory, UserSession } from '../types';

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
  const [title, setTitle] = useState('Book flight tickets for Delhi');
  const [category, setCategory] = useState<TaskCategory>('Errands');
  const [assignee, setAssignee] = useState(user.name || 'Alex');
  const [scheduleType, setScheduleType] = useState<ScheduleType>('One-time');
  const [timing, setTiming] = useState('14:00');
  const [isPrivate, setIsPrivate] = useState(false);
  const [error, setError] = useState('');

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }
    setError('');
    onCreateTask({
      title,
      category,
      assignee,
      scheduleType,
      timing,
      isPrivate,
    });
  };

  return (
    <form
      onSubmit={handleSave}
      className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-6 lg:items-start"
    >
      {/* 1. Form: New Task Setup */}
      <section aria-label="New Task Setup">
        <article className="bg-surface text-on-surface border border-line rounded-2xl p-4 lg:p-5 flex flex-col gap-4">
          <header className="flex items-center justify-between border-b border-line pb-2.5">
            <h2 className="font-title text-[16px] leading-[22px] font-semibold tracking-[-0.1px] text-ink">
              New Task Setup
            </h2>
            <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
              RoutineSync
            </span>
          </header>

          <div className="flex flex-col gap-4">
            {/* Field 1: Task Title */}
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
                placeholder="Book flight tickets for Delhi"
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

            {/* Field 2: Category */}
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
              <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                Choose from Habits, Chores, Errands, Health
              </span>
            </label>

            {/* Field 3: Assignee */}
            <label className="w-full flex flex-col gap-1">
              <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                Assignee
              </span>
              <select
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
              >
                {members.map((member) => (
                  <option key={member.id} value={member.name}>
                    {member.relation === 'Owner'
                      ? member.name
                      : `${member.name} (${member.relation})`}
                  </option>
                ))}
                <option value="Shared Household">Shared Household</option>
              </select>
              <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                Self or shared with Family and Friends
              </span>
            </label>

            {/* Field 4: Schedule Type */}
            <label className="w-full flex flex-col gap-1">
              <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                Schedule Type
              </span>
              <select
                value={scheduleType}
                onChange={(e) => setScheduleType(e.target.value as ScheduleType)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] leading-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
              >
                <option value="One-time">One-time</option>
                <option value="Recurring">Recurring</option>
                <option value="Biweekly">Biweekly</option>
              </select>
              <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                One-time, recurring, or biweekly
              </span>
            </label>

            {/* Field 5: Timing */}
            <label className="w-full flex flex-col gap-1">
              <span className="font-label text-[12px] leading-4 font-semibold text-ink">
                Timing
              </span>
              <input
                type="text"
                value={timing}
                onChange={(e) => setTiming(e.target.value)}
                placeholder="14:00"
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink placeholder:text-ink-2 border border-line text-[14px] leading-5 tabular-nums focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
              />
              <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                Specific time or whole day
              </span>
            </label>

            {/* Field 6: Private Task */}
            <label className="flex items-start gap-3 p-3 rounded-xl bg-surface-2 border border-line cursor-pointer">
              <input
                type="checkbox"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
                className="mt-0.5 w-5 h-5 rounded-sm border-line text-primary accent-primary focus:ring-primary cursor-pointer shrink-0"
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[14px] leading-5 font-semibold text-ink">
                  Private Task
                </span>
                <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                  Keep hidden from shared profile · Only visible to {user.name}
                </span>
              </div>
            </label>
          </div>
        </article>
      </section>

      {/* 2. Action Bar */}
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
            {category} · {assignee} · {scheduleType} · {timing || 'Today'}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-ink-2">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {isPrivate ? 'lock' : 'notifications_active'}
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
            {isPrivate ? 'check_circle' : 'notifications'}
          </span>
          <span className="font-label text-[14px] leading-5 font-semibold whitespace-nowrap">
            {isPrivate ? 'Save Private Task' : 'Save & Notify Family'}
          </span>
        </button>
      </section>
    </form>
  );
}
