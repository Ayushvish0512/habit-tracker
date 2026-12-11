import { useState } from 'react';
import { AppScreen, AppSettings, RoutineTask, TaskCategory } from '../types';
import { CategoryBadge } from './CategoryBadge';

interface TasksViewProps {
  tasks: RoutineTask[];
  settings: AppSettings;
  onToggleTask: (id: string) => void;
  onSelectTask: (task: RoutineTask) => void;
  onDeleteTask: (id: string) => void;
  onNavigate: (screen: AppScreen) => void;
}

type StatusFilter = 'All' | 'Active' | 'Completed' | 'Private';

export function TasksView({
  tasks,
  settings,
  onToggleTask,
  onSelectTask,
  onDeleteTask,
  onNavigate,
}: TasksViewProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | TaskCategory>('All');

  const filtered = tasks.filter((task) => {
    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Active' && !task.completed) ||
      (statusFilter === 'Completed' && task.completed) ||
      (statusFilter === 'Private' && task.isPrivate);
    const matchesCat = categoryFilter === 'All' || task.category === categoryFilter;
    return matchesStatus && matchesCat;
  });

  const activeCount = tasks.filter((t) => !t.completed).length;
  const doneCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="flex flex-col gap-4">
      {/* Summary Header Card */}
      <section className="bg-surface border border-line rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-[18px] font-semibold text-ink">
            Full Routine Schedule
          </h2>
          <p className="font-label text-[12px] text-ink-2 tabular-nums">
            {activeCount} remaining · {doneCount} completed · {tasks.length} total tasks
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('new-task')}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-primary text-on-primary font-label text-[13px] font-semibold hover:opacity-90 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add
          </span>
          New Task
        </button>
      </section>

      {/* Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(['All', 'Active', 'Completed', 'Private'] as StatusFilter[]).map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={statusFilter === status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-1.5 min-h-[36px] rounded-full border font-label text-[12px] font-semibold shrink-0 transition-colors cursor-pointer ${
                statusFilter === status
                  ? 'bg-primary-soft text-on-primary-soft border-primary'
                  : 'bg-surface text-ink-2 border-line hover:bg-surface-2'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as 'All' | TaskCategory)}
          className="min-h-[40px] px-3 py-1.5 rounded-xl bg-surface text-ink border border-line font-label text-[13px] focus:outline-none focus:border-primary"
        >
          <option value="All">All Categories</option>
          <option value="Habits">Habits</option>
          <option value="Chores">Chores</option>
          <option value="Errands">Errands</option>
          <option value="Health">Health</option>
        </select>
      </div>

      {/* Tasks List */}
      {filtered.length === 0 ? (
        <div className="bg-surface border border-line rounded-2xl p-8 text-center flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-[32px] text-ink-2" aria-hidden="true">
            checklist
          </span>
          <p className="font-title text-[16px] font-semibold text-ink">No tasks in this view</p>
          <p className="font-body text-[14px] text-ink-2">
            Adjust your filter or create a new routine task.
          </p>
        </div>
      ) : (
        <ul className="bg-surface border border-line rounded-2xl divide-y divide-line overflow-hidden">
          {filtered.map((task) => (
            <li
              key={task.id}
              className={`px-4 py-3.5 flex items-start gap-3 transition-colors ${
                task.completed ? 'bg-primary-soft/30' : 'hover:bg-surface-2/60'
              }`}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
                aria-label={`Mark ${task.title} complete`}
                className="mt-1 w-5 h-5 rounded-sm border-line text-primary accent-primary focus:ring-primary cursor-pointer shrink-0"
              />
              <button
                type="button"
                onClick={() => onSelectTask(task)}
                className="flex-1 min-w-0 text-left flex flex-col gap-1 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[14px] font-semibold text-ink truncate">
                    {task.title}
                  </span>
                  <CategoryBadge category={task.category} />
                </div>
                <div className="flex flex-wrap items-center gap-2 font-label text-[12px] text-ink-2 tabular-nums">
                  {task.isPrivate && settings.privateTaskLock && (
                    <span className="inline-flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                        lock
                      </span>
                      Private
                    </span>
                  )}
                  <span>{task.subtitle}</span>
                  <span>·</span>
                  <span>{task.scheduleType}</span>
                </div>
              </button>
              <div className="flex items-center gap-1 shrink-0">
                {task.completed && (
                  <span
                    className="material-symbols-outlined text-[20px] text-success"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onDeleteTask(task.id)}
                  aria-label={`Delete ${task.title}`}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full text-ink-2 hover:text-danger hover:bg-surface-2 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
