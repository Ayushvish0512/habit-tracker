import { useMemo, useState } from 'react';
import {
  AppScreen,
  AppSettings,
  HouseholdMember,
  RoutineTask,
  TaskCategory,
  VisibilityFilter,
} from '../types';
import { CategoryBadge } from './CategoryBadge';
import { ResilientImage } from './ResilientImage';

interface DashboardViewProps {
  tasks: RoutineTask[];
  members: HouseholdMember[];
  settings: AppSettings;
  onToggleTask: (id: string) => void;
  onSelectTask: (task: RoutineTask) => void;
  onNavigate: (screen: AppScreen) => void;
}

const CATEGORIES: ('All' | TaskCategory)[] = ['All', 'Habits', 'Chores', 'Errands', 'Health'];

export function DashboardView({
  tasks,
  members,
  settings,
  onToggleTask,
  onSelectTask,
  onNavigate,
}: DashboardViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | TaskCategory>('All');
  const [visibilityFilter, setVisibilityFilter] = useState<VisibilityFilter>('All');

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const sharedCount = tasks.filter((t) => !t.isPrivate).length;
  const privateCount = tasks.filter((t) => t.isPrivate).length;

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesCat = activeCategory === 'All' || task.category === activeCategory;
      const matchesVis =
        visibilityFilter === 'All' ||
        (visibilityFilter === 'Private' && task.isPrivate) ||
        (visibilityFilter === 'Shared' && !task.isPrivate);
      const matchesQuery =
        !q ||
        task.title.toLowerCase().includes(q) ||
        (task.subtitle ?? '').toLowerCase().includes(q) ||
        task.category.toLowerCase().includes(q) ||
        (typeof task.assignee === 'string' ? task.assignee : '').toLowerCase().includes(q);
      return matchesCat && matchesVis && matchesQuery;
    });
  }, [tasks, searchQuery, activeCategory, visibilityFilter]);

  const cycleVisibilityFilter = () => {
    setVisibilityFilter((prev) => {
      if (prev === 'All') return 'Shared';
      if (prev === 'Shared') return 'Private';
      return 'All';
    });
  };

  const visibilityLabel =
    visibilityFilter === 'All'
      ? 'All Categories'
      : visibilityFilter === 'Shared'
      ? 'Shared Only'
      : 'Private Only';

  const visibilityCount =
    visibilityFilter === 'All'
      ? tasks.filter((t) => t.completed).length
      : visibilityFilter === 'Shared'
      ? sharedCount
      : privateCount;

  return (
    <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-6 lg:items-start">
      {/* Left / Top Column: Status Card + Desktop Quick Create */}
      <div className="flex flex-col gap-4">
        <section aria-label="RoutineSync Progress">
          <article className="bg-surface text-on-surface border border-line rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] leading-4 font-semibold text-ink-2">
                  RoutineSync Progress
                </span>
                <h2 className="font-headline text-[20px] leading-[26px] font-semibold tracking-[-0.2px] text-ink tabular-nums">
                  {completedCount === totalCount && totalCount > 0
                    ? '13 Active Days Streak'
                    : '12 Active Days Streak'}
                </h2>
              </div>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary-soft text-on-primary-soft shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  local_fire_department
                </span>
              </span>
            </div>

            <div className="bg-surface-2 border border-line rounded-xl p-3 flex flex-col gap-1.5">
              <p className="font-body text-[14px] leading-5 text-ink tabular-nums">
                {completionRate}% completion rate across Family and Friends
              </p>
              <div
                className="w-full h-2 rounded-full bg-surface border border-line overflow-hidden"
                role="progressbar"
                aria-valuenow={completionRate}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Daily task completion rate"
              >
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
              <p className="font-label text-[12px] leading-4 font-medium text-ink-2 tabular-nums">
                {completedCount} of {totalCount} tasks finished today
              </p>
            </div>

            <footer className="flex items-center justify-between pt-0.5">
              <div className="flex -space-x-2">
                {members.slice(0, 4).map((member) => (
                  <ResilientImage
                    key={member.id}
                    src={member.avatarUrl}
                    alt={member.name}
                    fallbackText={member.name}
                    className="w-7 h-7 rounded-full object-cover border-2 border-surface text-[10px]"
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('habits')}
                className="inline-flex items-center gap-1 min-h-[36px] text-ink hover:text-primary transition-colors duration-150 cursor-pointer"
              >
                <span className="font-label text-[14px] leading-5 font-semibold whitespace-nowrap">
                  View Analytics
                </span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </footer>
          </article>
        </section>

        {/* Desktop Quick Action Card */}
        <div className="hidden lg:flex bg-surface border border-line rounded-2xl p-4 flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-title text-[15px] font-semibold text-ink">
                Plan a Household Task
              </h3>
              <p className="font-label text-[12px] text-ink-2">
                Assign to Family, Friends, or keep Private
              </p>
            </div>
            <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
              event_available
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('new-task')}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              add
            </span>
            <span className="font-label text-[14px] font-semibold whitespace-nowrap">
              Add New Task
            </span>
          </button>
        </div>
      </div>

      {/* Right / Main Column: Search, Chips, and Today Schedule */}
      <div className="flex flex-col gap-4">
        {/* Search Bar & Filter Button */}
        <section aria-label="Search tasks" className="flex items-center gap-2">
          <label className="flex-1 relative flex items-center">
            <span className="sr-only">Search habits, chores, errands</span>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[20px] text-ink-2 absolute left-3 pointer-events-none"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search habits, chores, errands..."
              className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-xl bg-surface text-ink placeholder:text-ink-2 border border-line text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </label>

          <button
            type="button"
            onClick={cycleVisibilityFilter}
            title="Cycle between All, Shared Only, and Private Only tasks"
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-xl border shrink-0 transition-colors duration-150 cursor-pointer ${
              visibilityFilter !== 'All'
                ? 'bg-primary-soft text-on-primary-soft border-primary'
                : 'bg-surface text-ink border-line hover:bg-surface-2'
            }`}
          >
            <span className="font-label text-[12px] font-semibold whitespace-nowrap">
              {visibilityLabel}
            </span>
            <span className="font-label text-[12px] font-medium px-1.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft tabular-nums">
              {visibilityCount}
            </span>
          </button>
        </section>

        {/* Category Filter Chips */}
        <section
          aria-label="Category filters"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center justify-center px-4 py-1.5 min-h-[36px] rounded-full border shrink-0 transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-primary-soft text-on-primary-soft border-primary'
                    : 'bg-surface text-ink-2 border-line hover:bg-surface-2'
                }`}
              >
                <span className="font-label text-[12px] leading-4 font-semibold whitespace-nowrap">
                  {category}
                </span>
              </button>
            );
          })}
        </section>

        {/* Today RoutineSync Schedule List */}
        <section aria-label="Today RoutineSync Schedule" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <h2 className="font-title text-[16px] leading-[22px] font-semibold tracking-[-0.1px] text-ink">
                  Today RoutineSync Schedule
                </h2>
                <span className="font-label text-[12px] font-medium px-2 py-0.5 rounded-full bg-surface-2 border border-line text-ink tabular-nums">
                  {filteredTasks.length}
                </span>
              </div>
              <span className="font-label text-[12px] leading-4 font-medium text-ink-2">
                Shared with Family and Friends
              </span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('tasks')}
              className="inline-flex items-center gap-0.5 min-h-[36px] text-ink hover:text-primary shrink-0 cursor-pointer"
            >
              <span className="font-label text-[12px] font-semibold whitespace-nowrap">
                See all
              </span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>

          {filteredTasks.length === 0 ? (
            <div className="bg-surface border border-line rounded-2xl p-6 text-center flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-[28px] text-ink-2" aria-hidden="true">
                event_busy
              </span>
              <p className="font-title text-[15px] font-semibold text-ink">
                No matching tasks found
              </p>
              <p className="font-body text-[13px] text-ink-2">
                Try clearing your search or category filter, or add a new task.
              </p>
              <div className="flex items-center gap-2 mt-2">
                {(searchQuery || activeCategory !== 'All' || visibilityFilter !== 'All') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('All');
                      setVisibilityFilter('All');
                    }}
                    className="min-h-[40px] px-4 py-2 rounded-full bg-surface-2 border border-line font-label text-[13px] font-semibold text-ink hover:bg-primary-soft/50 cursor-pointer"
                  >
                    Reset Filters
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('new-task')}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-primary font-label text-[13px] font-semibold text-on-primary hover:opacity-90 cursor-pointer"
                >
                  Add Task
                </button>
              </div>
            </div>
          ) : (
            <ul className="bg-surface border border-line rounded-2xl divide-y divide-line overflow-hidden">
              {filteredTasks.map((task) => {
                const isLockedPrivate = task.isPrivate && settings.privateTaskLock;
                return (
                  <li
                    key={task.id}
                    className={`px-4 py-3 flex items-start gap-3 transition-colors duration-150 ${
                      task.completed ? 'bg-primary-soft/30' : 'hover:bg-surface-2/60'
                    }`}
                  >
                    <div className="pt-0.5 shrink-0">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => onToggleTask(task.id)}
                        aria-label={`Mark ${task.title} complete`}
                        className="w-5 h-5 rounded-sm border-line text-primary accent-primary focus:ring-primary cursor-pointer"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectTask(task)}
                      className="flex-1 min-w-0 flex flex-col gap-1 text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-label text-[14px] leading-5 font-semibold truncate ${
                            task.completed ? 'text-ink' : 'text-ink'
                          }`}
                        >
                          {task.title}
                        </span>
                        <CategoryBadge category={task.category} />
                      </div>
                      <div className="flex items-center gap-1.5 text-ink-2">
                        {isLockedPrivate && (
                          <span
                            className="material-symbols-outlined text-[14px] text-ink-2 shrink-0"
                            title="Private Task Lock enabled"
                            aria-hidden="true"
                          >
                            lock
                          </span>
                        )}
                        <span className="font-label text-[12px] leading-4 font-medium tabular-nums truncate">
                          {task.subtitle}
                        </span>
                      </div>
                    </button>

                    {task.completed && (
                      <span
                        className="material-symbols-outlined text-[20px] text-success shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
