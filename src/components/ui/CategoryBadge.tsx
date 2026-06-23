import React from 'react';

interface CategoryBadgeProps {
  category: 'Hot' | 'Warm' | 'Cold';
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({ category }) => {
  const styles: Record<CategoryBadgeProps['category'], string> = {
    'Hot': 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-900/50',
    'Warm': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/50',
    'Cold': 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-900/50',
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles[category]}`}>
      <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
        category === 'Hot' ? 'bg-red-500' : category === 'Warm' ? 'bg-amber-500' : 'bg-blue-500'
      }`} />
      {category}
    </span>
  );
};
