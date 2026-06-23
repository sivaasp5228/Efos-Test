import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarClock,
  Clock,
  CheckCircle,
  Play,
  Pause,
  MessageCircle,
  Mail,
  Smartphone,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { followUpWorkflows, mockLeads } from '../data/mockData';
import { FollowUpWorkflow } from '../types';

export const FollowUps: React.FC = () => {
  const [workflows, setWorkflows] = useState<FollowUpWorkflow[]>(followUpWorkflows);
  const [triggeringId, setTriggeringId] = useState<string | null>(null);
  const [triggerLog, setTriggerLog] = useState<{ id: string, name: string, event: string, timestamp: string }[]>([
    { id: "log-1", name: "Aarav Sharma", event: "Welcome Message Sent via WhatsApp", timestamp: "Today, 10:25 AM" },
    { id: "log-2", name: "Diya Patel", event: "ROI Curriculum Emailed", timestamp: "Yesterday, 04:12 PM" },
    { id: "log-3", name: "Ananya Iyer", event: "Success Story WhatsApp Sent", timestamp: "2026-06-20, 11:30 AM" }
  ]);

  const handleToggleStatus = (id: string) => {
    setWorkflows(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, status: w.status === 'Active' ? 'Paused' : 'Active' };
      }
      return w;
    }));
  };

  const handleManualTrigger = (w: FollowUpWorkflow) => {
    setTriggeringId(w.id);
    // Simulate API request trigger
    setTimeout(() => {
      const newLog = {
        id: Math.random().toString(),
        name: mockLeads[0]?.name || "All Qualified Leads",
        event: `${w.stageName} manually triggered via ${w.channel}`,
        timestamp: "Just now"
      };
      setTriggerLog(prev => [newLog, ...prev]);
      setTriggeringId(null);
      alert(`${w.stageName} has been triggered successfully for pending candidates.`);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl text-slate-800 dark:text-white">
            Automation Workflows
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Design lead sequences based on matching metrics, course tracks, and response delays.
          </p>
        </div>
      </div>

      {/* Visual Sequence Timeline Nodes */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900 space-y-6">
        <h3 className="font-display font-semibold text-slate-850 dark:text-slate-100 text-base">
          Enrollment Follow-Up Pipeline
        </h3>

        {/* Timeline Line */}
        <div className="relative flex flex-col gap-8 md:flex-row md:gap-4 justify-between items-stretch">
          {workflows.map((w, idx) => {
            const isLast = idx === workflows.length - 1;
            return (
              <div key={w.id} className="flex-1 flex flex-col md:flex-row items-center md:items-start group relative">
                {/* Node Box */}
                <div className="flex-1 w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/40 relative">
                  {/* Channel icon indicators */}
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider">Day {w.day}</span>
                    <div className="flex items-center gap-1 text-slate-400">
                      {w.channel === 'WhatsApp' && <MessageCircle className="h-4 w-4 text-emerald-500" />}
                      {w.channel === 'Email' && <Mail className="h-4 w-4 text-primary-500" />}
                      {w.channel === 'SMS' && <Smartphone className="h-4 w-4 text-amber-500" />}
                    </div>
                  </div>

                  <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">{w.stageName}</h4>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 italic leading-normal">&ldquo;{w.content}&rdquo;</p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/60 pt-3 dark:border-slate-800 text-xs">
                    <button
                      onClick={() => handleToggleStatus(w.id)}
                      className={`flex items-center gap-1 font-semibold ${
                        w.status === 'Active' ? 'text-success-600' : 'text-slate-400'
                      }`}
                    >
                      {w.status === 'Active' ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      {w.status}
                    </button>

                    <button
                      onClick={() => handleManualTrigger(w)}
                      disabled={triggeringId === w.id}
                      className="flex items-center gap-1 font-semibold text-primary-600 dark:text-primary-400 hover:underline disabled:opacity-50"
                    >
                      {triggeringId === w.id ? 'Running...' : 'Trigger Now'}
                    </button>
                  </div>
                </div>

                {/* Arrow connector */}
                {!isLast && (
                  <div className="hidden md:flex items-center justify-center h-full px-2 text-slate-300 dark:text-slate-700 self-center">
                    <ChevronRight className="h-6 w-6" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline logs */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-slate-850 dark:text-slate-100 text-base flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary-500" />
            Execution Logs
          </h3>
          <span className="text-xs bg-slate-100 text-slate-500 dark:bg-slate-850 dark:text-slate-450 px-2 py-0.5 rounded-full font-medium">Real-time sync</span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
          {triggerLog.map((log) => (
            <div key={log.id} className="py-3 flex items-center justify-between hover:bg-slate-50/50 dark:hover:bg-slate-850/20 px-2 rounded-xl transition">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                <div>
                  <span className="font-bold text-slate-750 dark:text-slate-200">{log.name}</span>
                  <span className="text-slate-400 mx-2">•</span>
                  <span className="text-slate-500 dark:text-slate-400">{log.event}</span>
                </div>
              </div>
              <span className="text-slate-450 whitespace-nowrap">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
