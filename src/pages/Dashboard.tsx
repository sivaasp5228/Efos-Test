import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Flame,
  UserCheck,
  GraduationCap,
  Percent,
  TrendingUp,
  Download,
  Calendar,
  Sparkles
} from 'lucide-react';
import { KPICard } from '../components/ui/KPICard';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area
} from 'recharts';
import {
  mockKPIMetrics,
  sourceData,
  monthlyGrowthData,
  tempDistributionData,
  funnelData
} from '../data/mockData';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export const Dashboard: React.FC = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Title Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl text-slate-800 dark:text-white">
            Admissions Overview
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Welcome back. Here is the latest intelligence report for EnrollAI.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-350 dark:hover:bg-slate-850">
            <Calendar className="h-4 w-4" />
            Last 30 Days
          </button>
          <button className="flex h-10 items-center gap-2 rounded-xl bg-primary-600 px-4 text-sm font-semibold text-white shadow-premium hover:bg-primary-700">
            <Download className="h-4 w-4" />
            Export PDF Report
          </button>
        </div>
      </div>

      {/* KPI Section */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        <KPICard
          title="Total Leads"
          value={mockKPIMetrics.totalLeads}
          icon={Users}
          trend={mockKPIMetrics.totalLeadsTrend}
          description="Total active registrations"
          iconColor="text-primary-600 bg-primary-50 dark:bg-primary-950/40"
        />
        <KPICard
          title="Hot Leads"
          value={mockKPIMetrics.hotLeads}
          icon={Flame}
          trend={mockKPIMetrics.hotLeadsTrend}
          description="Highly active candidates"
          iconColor="text-danger-500 bg-danger-50 dark:bg-danger-950/40"
        />
        <KPICard
          title="Qualified Leads"
          value={mockKPIMetrics.qualifiedLeads}
          icon={UserCheck}
          trend={mockKPIMetrics.qualifiedLeadsTrend}
          description="Passed initial screening"
          iconColor="text-warning-500 bg-warning-50 dark:bg-warning-950/40"
        />
        <KPICard
          title="Enrollments"
          value={mockKPIMetrics.enrollments}
          icon={GraduationCap}
          trend={mockKPIMetrics.enrollmentsTrend}
          description="Officially onboarded students"
          iconColor="text-success-500 bg-success-50 dark:bg-success-950/40"
        />
        <KPICard
          title="Conversion Rate"
          value={`${mockKPIMetrics.conversionRate}%`}
          icon={Percent}
          trend={mockKPIMetrics.conversionRateTrend}
          description="Lead to enrollment ratio"
          iconColor="text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40"
        />
      </motion.div>

      {/* AI Recommendation Alert */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col gap-4 md:flex-row md:items-center justify-between rounded-2xl border border-primary-100 bg-gradient-to-r from-primary-50/50 to-indigo-50/30 p-4 dark:border-primary-900/30 dark:from-primary-950/20 dark:to-indigo-950/10"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">
              AI Insight: High Interest Alert for Delhi Region
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Leads interested in &apos;MBA in Business Analytics&apos; from Delhi have increased by 24% this week. We recommend updating follow-up workflows for these leads.
            </p>
          </div>
        </div>
        <button className="flex h-9 items-center rounded-lg bg-primary-600 px-4 text-xs font-semibold text-white hover:bg-primary-700">
          Optimize Campaigns
        </button>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Monthly Lead Growth Chart */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between pb-6">
            <h3 className="font-display font-bold text-slate-800 dark:text-white">
              Lead Growth &amp; Enrollments
            </h3>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyGrowthData}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEnrollments" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <Legend verticalAlign="top" height={36} iconType="circle" />
                <Area type="monotone" name="Total Leads" dataKey="leads" stroke="#3b82f6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorLeads)" />
                <Area type="monotone" name="Enrollments" dataKey="enrollments" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorEnrollments)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Lead Source Pie Chart */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900"
        >
          <h3 className="font-display font-bold text-slate-800 dark:text-white mb-6">
            Lead Source Distribution
          </h3>
          <div className="h-64 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Custom Legends */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            {sourceData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs font-medium">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-slate-600 dark:text-slate-400">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Hot/Warm/Cold Distribution Donut Chart */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900"
        >
          <h3 className="font-display font-bold text-slate-800 dark:text-white mb-6">
            Lead Interest Distribution
          </h3>
          <div className="h-64 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tempDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {tempDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-around mt-4">
            {tempDistributionData.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
                <span className="text-sm font-bold mt-1 text-slate-500">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Enrollment Funnel Bar Chart */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900"
        >
          <h3 className="font-display font-bold text-slate-800 dark:text-white mb-6">
            Enrollment Conversion Funnel
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="radial" innerRadius="20%" outerRadius="100%" barSize={12} data={funnelData}>
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <RadialBar
                  background
                  dataKey="value"
                  label={{ position: 'insideStart', fill: '#fff', fontSize: 10 }}
                />
                <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Recharts RadialBar has a specific wrapper issue, let me import directly
import { RadialBar } from 'recharts';
