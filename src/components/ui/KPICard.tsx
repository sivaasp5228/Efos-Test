import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend: number;
  description: string;
  iconColor: string;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  description,
  iconColor
}) => {
  const isPositive = trend >= 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 dark:shadow-premium-dark"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 font-display">
          {title}
        </span>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconColor} bg-opacity-10 dark:bg-opacity-20`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white font-display">
          {value}
        </span>
        <span className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold ${
          isPositive 
            ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400' 
            : 'bg-danger-50 text-danger-600 dark:bg-danger-950/30 dark:text-danger-400'
        }`}>
          {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {Math.abs(trend)}%
        </span>
      </div>

      <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
        {description}
      </p>
    </motion.div>
  );
};
