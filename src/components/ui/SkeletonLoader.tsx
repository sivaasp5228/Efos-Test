import React from 'react';

interface SkeletonLoaderProps {
  type?: 'card' | 'table' | 'chart';
  count?: number;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  type = 'card',
  count = 1
}) => {
  const items = Array.from({ length: count });

  if (type === 'table') {
    return (
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 animate-pulse">
        <div className="flex items-center justify-between pb-6">
          <div className="h-8 w-48 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-24 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-6 gap-4 border-b pb-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-4 rounded bg-slate-200 dark:bg-slate-800" />
            ))}
          </div>
          {items.map((_, idx) => (
            <div key={idx} className="grid grid-cols-6 gap-4 py-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-4 rounded bg-slate-100 dark:bg-slate-850" />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 animate-pulse">
        <div className="h-6 w-32 rounded bg-slate-200 dark:bg-slate-800 mb-6" />
        <div className="h-48 w-full rounded-xl bg-slate-100 dark:bg-slate-850" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900 animate-pulse"
        >
          <div className="flex items-center justify-between">
            <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-10 w-10 rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="mt-4 h-8 w-32 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 h-4 w-48 rounded bg-slate-100 dark:bg-slate-850" />
        </div>
      ))}
    </div>
  );
};
