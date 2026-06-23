import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Flame, HelpCircle, GraduationCap, Trophy, Award, MapPin } from 'lucide-react';
import { mockLeads, leadStatusStages } from '../data/mockData';
import { Lead } from '../types';

export const EnrollmentTracking: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>(mockLeads);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStage: Lead['status']) => {
    e.preventDefault();
    const leadId = e.dataTransfer.getData('text/plain');
    if (!leadId) return;

    const updated = leads.map(lead => {
      if (lead.id === leadId) {
        // Log to timeline as well
        const newTimeline = [
          {
            id: Math.random().toString(),
            type: 'status_change' as const,
            title: 'Status Updated',
            description: `Moved to stage ${targetStage} via Board.`,
            timestamp: 'Just now'
          },
          ...(lead.timeline || [])
        ];
        return { ...lead, status: targetStage, timeline: newTimeline };
      }
      return lead;
    });
    setLeads(updated);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl text-slate-800 dark:text-white">
          Kanban Board Pipeline
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Drag and drop candidates across pipeline validation gates to trigger auto-replies.
          {/* Note message */}
          <span className="block mt-1 font-semibold text-primary-600 dark:text-primary-400 text-xs">
            💡 Tip: Drag card from one column to another to update status!
          </span>
        </p>
      </div>

      {/* Kanban Layout */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-4 items-start overflow-x-auto pb-4">
        {leadStatusStages.map((stage) => {
          const stageLeads = leads.filter(l => l.status === stage.id);
          return (
            <div
              key={stage.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage.id as any)}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-premium dark:border-slate-850 dark:bg-slate-900 min-h-[500px] flex flex-col"
            >
              {/* Stage Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
                <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${stage.color}`}>
                  {stage.title}
                </span>
                <span className="text-xs text-slate-400 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                  {stageLeads.length}
                </span>
              </div>

              {/* Cards Container */}
              <div className="flex-1 space-y-3">
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, lead.id)}
                    className="cursor-grab active:cursor-grabbing rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-all dark:border-slate-800 dark:bg-slate-950/40 relative group"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <span className="font-display font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
                        {lead.name}
                      </span>
                      {lead.leadCategory === 'Hot' && (
                        <Flame className="h-4 w-4 text-danger-500 shrink-0" />
                      )}
                    </div>

                    <div className="mt-2 flex items-center gap-1 text-[11px] text-slate-400">
                      <MapPin className="h-3 w-3" />
                      <span>{lead.city}</span>
                    </div>

                    {/* Course */}
                    <div className="mt-3 flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      <Award className="h-3.5 w-3.5 text-primary-500 shrink-0" />
                      <span className="truncate">{lead.courseInterested}</span>
                    </div>

                    {/* Footer */}
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-850 pt-3 text-[10px] text-slate-450">
                      <span>ID: {lead.id}</span>
                      <span className="font-bold text-slate-600 dark:text-slate-350 bg-slate-50 dark:bg-slate-900 px-1.5 py-0.5 rounded">Score: {lead.leadScore}</span>
                    </div>
                  </div>
                ))}

                {stageLeads.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-center text-slate-300 dark:text-slate-700 select-none">
                    <GitBranch className="h-8 w-8 stroke-[1.5]" />
                    <span className="text-[10px] font-semibold mt-2">No Candidates</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
