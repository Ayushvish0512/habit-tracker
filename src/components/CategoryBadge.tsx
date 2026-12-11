import { TaskCategory } from '../types';

interface CategoryBadgeProps {
  category: TaskCategory;
}

const CATEGORY_STYLES: Record<TaskCategory, string> = {
  Health: 'bg-tertiary text-on-tertiary',
  Errands: 'bg-primary-soft text-on-primary-soft',
  Habits: 'bg-success text-on-success',
  Chores: 'bg-secondary text-on-secondary',
};

export function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <span
      className={`font-label text-[12px] leading-4 font-medium px-2.5 py-0.5 rounded-full shrink-0 whitespace-nowrap ${CATEGORY_STYLES[category]}`}
    >
      {category}
    </span>
  );
}
