import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Phone, Mail, Award, MessageCircle, ArrowUpRight, ShieldCheck, MapPin } from 'lucide-react';
import { mockLeads } from '../data/mockData';

export const PriorityLeads: React.FC = () => {
  const hotLeads = mockLeads.filter(lead => lead.leadCategory === 'Hot' && lead.status !== 'Enrolled' && lead.status !== 'Rejected');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-danger-50 text-danger-500 dark:bg-danger-950/40">
          <Flame className="h-6 w-6 animate-pulse" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl text-slate-800 dark:text-white">
            High Priority Actions
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Hot leads needing immediate coordinator responses. Action required today.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {hotLeads.map((lead) => (
          <motion.div
            key={lead.id}
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-premium dark:border-slate-800 dark:bg-slate-900 justify-between"
          >
            {/* Header info */}
            <div>
              <div className="flex items-start justify-between">
                <div className="flex flex-col">
                  <span className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">
                    {lead.name}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                    <MapPin className="h-3 w-3" />
                    <span>{lead.city}</span>
                  </div>
                </div>
                <div className="flex h-10 w-10 flex-col items-center justify-center rounded-xl bg-danger-50 dark:bg-danger-950/40 text-danger-500 font-bold font-display text-sm">
                  {lead.leadScore}
                  <span className="text-[8px] text-danger-400/80 -mt-0.5">SCORE</span>
                </div>
              </div>

              {/* Course badge */}
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-950/30 dark:text-primary-400">
                <Award className="h-3.5 w-3.5" />
                {lead.courseInterested}
              </div>

              {/* Details list */}
              <div className="mt-5 space-y-2.5 text-xs border-t border-slate-100 pt-4 dark:border-slate-850">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Email:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">{lead.email}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Phone:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">{lead.phone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Source:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">{lead.leadSource}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Last activity:</span>
                  <span className="font-semibold text-slate-500 dark:text-slate-400">{lead.lastActivity}</span>
                </div>
              </div>

              {/* Coordinator notes preview */}
              {lead.notes && (
                <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950 text-slate-500 border border-slate-150 dark:border-slate-800">
                  <span className="font-semibold block mb-0.5 text-slate-700 dark:text-slate-350">Last note:</span>
                  {lead.notes}
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="mt-6 flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-850">
              <button
                onClick={() => {
                  window.location.href = `tel:${lead.phone}`;
                }}
                className="flex-1 flex h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:hover:bg-slate-850 dark:text-slate-350"
              >
                <Phone className="h-4 w-4" />
                Call Lead
              </button>

              <button
                onClick={() => {
                  window.location.href = `mailto:${lead.email}`;
                }}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-500 dark:border-slate-800 dark:hover:bg-slate-850"
              >
                <Mail className="h-4 w-4" />
              </button>

              <button
                onClick={() => {
                  // Direct to messages panel or open whatsapp link
                  const url = `https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`;
                  window.open(url, '_blank');
                }}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-success-500 hover:bg-success-600 text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}

        {hotLeads.length === 0 && (
          <div className="col-span-full py-12">
            <div className="flex flex-col items-center justify-center text-center">
              <ShieldCheck className="h-12 w-12 text-slate-300" />
              <span className="text-slate-500 font-semibold mt-4">All hot leads have been processed!</span>
              <p className="text-xs text-slate-400 mt-1">Excellent work. Check back for auto-assessed leads.</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};
