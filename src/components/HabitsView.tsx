import { WEEKLY_HABIT_HISTORY } from '../data/initialData';
import { AppScreen, HouseholdMember, RoutineTask, TaskCategory } from '../types';
import { CategoryBadge } from './CategoryBadge';
import { ResilientImage } from './ResilientImage';

interface HabitsViewProps {
  tasks: RoutineTask[];
  members: HouseholdMember[];
  onToggleTask: (id: string) => void;
  onNavigate: (screen: AppScreen) => void;
}

const CATEGORY_LIST: TaskCategory[] = ['Habits', 'Health', 'Chores', 'Errands'];

export function HabitsView({ tasks, members, onToggleTask, onNavigate }: HabitsViewProps) {
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const overallRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const habitAndRecurring = tasks.filter(
    (t) => t.category === 'Habits' || t.scheduleType === 'recurring'
  );

  const weeklyData = WEEKLY_HABIT_HISTORY.map((entry, idx) =>
    idx === WEEKLY_HABIT_HISTORY.length - 1
      ? { ...entry, completed: completedCount, total: Math.max(totalCount, 1) }
      : entry
  );

  return (
    <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:gap-6">
      {/* Streak & Weekly Consistency */}
      <section className="bg-surface border border-line rounded-2xl p-4 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-label text-[12px] font-semibold text-ink-2">
              Consistency &amp; Streaks
            </span>
            <h2 className="font-headline text-[22px] font-bold text-ink tabular-nums">
              12 Active Days Streak
            </h2>
          </div>
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-soft text-on-primary-soft">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              local_fire_department
            </span>
          </span>
        </div>

        {/* 7-Day Bar Breakdown */}
        <div className="bg-surface-2 border border-line rounded-xl p-3.5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-label text-[13px] font-semibold text-ink">
              7-Day Completion
            </span>
            <span className="font-label text-[12px] font-semibold text-primary tabular-nums">
              {overallRate}% today
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
            {weeklyData.map((item) => {
              const pct = Math.min(100, Math.round((item.completed / item.total) * 100));
              return (
                <div key={item.day} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="font-label text-[11px] text-ink-2 tabular-nums">
                    {item.completed}/{item.total}
                  </span>
                  <div className="w-full max-w-[26px] h-16 rounded-full bg-surface border border-line overflow-hidden flex items-end">
                    <div
                      className="w-full bg-primary rounded-full transition-all duration-300"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="font-label text-[11px] font-semibold text-ink">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="flex flex-col gap-2.5">
          <h3 className="font-label text-[13px] font-semibold text-ink">By Category</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {CATEGORY_LIST.map((cat) => {
              const catTasks = tasks.filter((t) => t.category === cat);
              const catDone = catTasks.filter((t) => t.completed).length;
              return (
                <div
                  key={cat}
                  className="p-3 rounded-xl bg-surface-2 border border-line flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <CategoryBadge category={cat} />
                    <span className="font-label text-[12px] font-semibold text-ink tabular-nums">
                      {catDone}/{catTasks.length}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-surface overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{
                        width: `${
                          catTasks.length > 0 ? Math.round((catDone / catTasks.length) * 100) : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Right Column: Recurring Habits & Household Participation */}
      <div className="flex flex-col gap-4">
        <section className="bg-surface border border-line rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-title text-[16px] font-semibold text-ink">
                Daily Habits &amp; Recurring
              </h2>
              <p className="font-label text-[12px] text-ink-2">
                Tap to log today&apos;s completion
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('new-task')}
              className="font-label text-[12px] font-semibold text-primary hover:underline cursor-pointer"
            >
              + Add Habit
            </button>
          </div>

          {habitAndRecurring.length === 0 ? (
            <p className="font-body text-[13px] text-ink-2 py-4 text-center">
              No recurring habits yet. Create a habit in New Task.
            </p>
          ) : (
            <ul className="divide-y divide-line border border-line rounded-xl overflow-hidden">
              {habitAndRecurring.map((task) => (
                <li
                  key={task.id}
                  className={`px-3.5 py-3 flex items-center gap-3 ${
                    task.completed ? 'bg-primary-soft/30' : 'bg-surface'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task.id)}
                    aria-label={`Toggle ${task.title}`}
                    className="w-5 h-5 rounded-sm border-line text-primary accent-primary cursor-pointer shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-label text-[14px] font-semibold text-ink truncate">
                      {task.title}
                    </div>
                    <div className="font-label text-[12px] text-ink-2 tabular-nums">
                      {task.timing} · {task.streakDays ? `${task.streakDays}-day streak` : task.scheduleType}
                    </div>
                  </div>
                  <CategoryBadge category={task.category} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="bg-surface border border-line rounded-2xl p-4 flex flex-col gap-3">
          <h2 className="font-title text-[16px] font-semibold text-ink">
            Household Participation
          </h2>
          <div className="flex flex-col gap-2">
            {members.map((member) => {
              const memberTasks = tasks.filter(
                (t) =>
                  !t.isPrivate &&
                  (t.assignee === member.name || t.assignee === 'Shared Household')
              );
              const memberDone = memberTasks.filter((t) => t.completed).length;
              return (
                <div
                  key={member.id}
                  className="p-3 rounded-xl bg-surface-2 border border-line flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ResilientImage
                      src={member.avatarUrl}
                      alt={member.name}
                      fallbackText={member.name}
                      className="w-8 h-8 rounded-full object-cover border border-surface shrink-0 text-[11px]"
                    />
                    <div className="min-w-0">
                      <div className="font-label text-[14px] font-semibold text-ink truncate">
                        {member.name}
                      </div>
                      <div className="font-label text-[12px] text-ink-2">{member.relation}</div>
                    </div>
                  </div>
                  <span className="font-label text-[12px] font-semibold text-ink tabular-nums shrink-0">
                    {memberDone} / {memberTasks.length} done
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
