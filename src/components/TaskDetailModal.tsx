import { useEffect, useState } from 'react';
import { HouseholdMember, RoutineTask, ScheduleType, TaskCategory } from '../types';

interface TaskDetailModalProps {
  task: RoutineTask | null;
  members: HouseholdMember[];
  onClose: () => void;
  onSave: (id: string, updates: Partial<RoutineTask>) => void;
  onDelete: (id: string) => void;
}

export function TaskDetailModal({
  task,
  members,
  onClose,
  onSave,
  onDelete,
}: TaskDetailModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TaskCategory>('Errands');
  const [assignee, setAssignee] = useState('');
  const [scheduleType, setScheduleType] = useState<ScheduleType>('one_time');
  const [timing, setTiming] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setCategory(task.category);
      setAssignee(typeof task.assignee === 'string' ? task.assignee : '');
      setScheduleType(task.scheduleType ?? 'one_time');
      setTiming(task.timing ?? '');
      setIsPrivate(task.isPrivate ?? false);
    }
  }, [task]);

  if (!task) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    const timingLabel = timing.trim() || 'Today';
    const isPriv = isPrivate;
    const assigneeLabel = assignee || 'Shared Household';
    const subtitleParts = [
      isPriv
        ? 'Self (Private)'
        : assigneeLabel === 'Shared Household'
        ? 'Family shared event'
        : `Assigned to ${assigneeLabel}`,
      timingLabel,
    ];
    if (scheduleType !== 'one_time') {
      subtitleParts.push(scheduleType);
    }

    onSave(task.id, {
      title: cleanTitle,
      category,
      assignee: assigneeLabel === 'Shared Household' ? { type: 'household' as const } : { type: 'member' as const, memberId: assignee },
      scheduleType,
      timing: timingLabel,
      isPrivate: isPriv,
      visibility: isPriv ? 'private' : 'shared',
      subtitle: subtitleParts.join(' · '),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-inverse/40 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editTaskHeading"
    >
      <div className="w-full max-w-[430px] bg-surface border border-line rounded-t-3xl sm:rounded-2xl p-5 flex flex-col gap-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <h2 id="editTaskHeading" className="font-title text-[16px] font-semibold text-ink">
            Edit Task
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit task dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-2 text-ink hover:bg-primary-soft cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-semibold text-ink">Task Title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-ink">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] focus:outline-none focus:border-primary"
              >
                <option value="Errands">Errands</option>
                <option value="Habits">Habits</option>
                <option value="Chores">Chores</option>
                <option value="Health">Health</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-ink">Schedule</span>
              <select
                value={scheduleType}
                onChange={(e) => setScheduleType(e.target.value as ScheduleType)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] focus:outline-none focus:border-primary"
              >
                <option value="one_time">One-time</option>
                <option value="recurring">Recurring</option>
                <option value="biweekly">Biweekly</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-ink">Assignee</span>
              <select
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] focus:outline-none focus:border-primary"
              >
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.relation === 'Owner' ? m.name : `${m.name} (${m.relation})`}
                  </option>
                ))}
                <option value="household">Shared Household</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-ink">Timing</span>
              <input
                type="text"
                value={timing}
                onChange={(e) => setTiming(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-surface-2 text-ink border border-line text-[14px] tabular-nums focus:outline-none focus:border-primary focus:bg-surface"
              />
            </label>
          </div>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-surface-2 border border-line cursor-pointer">
            <input
              type="checkbox"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
              className="w-5 h-5 rounded-sm border-line text-primary accent-primary focus:ring-primary"
            />
            <div>
              <div className="font-label text-[14px] font-semibold text-ink">Private Task</div>
              <div className="font-label text-[12px] text-ink-2">
                Keep hidden from shared household members
              </div>
            </div>
          </label>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onDelete(task.id);
                onClose();
              }}
              className="min-h-[44px] px-4 py-2 rounded-full bg-surface-2 border border-line font-label text-[13px] font-semibold text-danger hover:bg-primary-soft/40 cursor-pointer"
            >
              Delete
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 rounded-full font-label text-[13px] font-semibold text-ink-2 hover:text-ink cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2 rounded-full bg-primary text-on-primary font-label text-[13px] font-semibold hover:opacity-90 cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
