import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import {
  sourceData,
  monthlyGrowthData,
  tempDistributionData,
  funnelData
} from '../data/mockData';
import { TrendingUp, BarChart3, PieChart as PieIcon, LineChart as LineIcon, Zap } from 'lucide-react';

const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const performanceRadarData = [
  { subject: 'Lead Volume', A: 120, B: 110, fullMark: 150 },
  { subject: 'Engagement Rate', A: 98, B: 130, fullMark: 150 },
  { subject: 'Matching Score', A: 86, B: 130, fullMark: 150 },
  { subject: 'Response Velocity', A: 99, B: 100, fullMark: 150 },
  { subject: 'Conversion Ratio', A: 85, B: 90, fullMark: 150 },
  { subject: 'Cost Efficiency', A: 65, B: 85, fullMark: 150 },
];

export const Analytics: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl text-slate-800 dark:text-white">
          Performance Analytics
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          In-depth data charts modeling recruitment channels, conversion velocity, and campaign return indicators.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Monthly lead growth Area Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-base mb-6 flex items-center gap-2">
            <LineIcon className="h-5 w-5 text-primary-500" />
            Monthly Lead Generation Trend
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyGrowthData}>
                <defs>
                  <linearGradient id="colorLeadsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <Area type="monotone" name="Total Leads" dataKey="leads" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorLeadsGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead conversion funnel chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-base mb-6 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-indigo-500" />
            Admissions Flow Velocity
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical">
                <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} width={80} />
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 8, 8, 0]}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Radar Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-base mb-6 flex items-center gap-2">
            <Zap className="h-5 w-5 text-warning-500" />
            Campaign Quality Assessment (Radar)
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={performanceRadarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={10} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="#94a3b8" fontSize={10} />
                <Radar name="Target Bench" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                <Radar name="Actual Output" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Source Pie Chart with grid list */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-base mb-6 flex items-center gap-2">
            <PieIcon className="h-5 w-5 text-emerald-500" />
            Source Value Breakdown
          </h3>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
