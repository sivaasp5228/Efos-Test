import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Send,
  Copy,
  Check,
  RefreshCw,
  MessageCircle,
  Mail,
  Smartphone,
  ChevronDown,
  User
} from 'lucide-react';
import { mockLeads } from '../data/mockData';
import { Lead } from '../types';

export const AIMessages: React.FC = () => {
  const [selectedLeadId, setSelectedLeadId] = useState(mockLeads[0]?.id || '');
  const [channel, setChannel] = useState<'WhatsApp' | 'Email' | 'SMS'>('WhatsApp');
  const [aiPrompt, setAiPrompt] = useState('Draft a personalized curriculum outline reminder emphasizing job placement support.');
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [chatLog, setChatLog] = useState<{ role: 'user' | 'assistant', text: string }[]>([]);

  const selectedLead = mockLeads.find(l => l.id === selectedLeadId);

  // Auto-generate initial template on load or lead switch
  useEffect(() => {
    if (selectedLead) {
      handleGenerate(true);
    }
  }, [selectedLeadId, channel]);

  const handleGenerate = (silent = false) => {
    if (!selectedLead) return;
    if (!silent) setIsGenerating(true);

    setTimeout(() => {
      let msg = '';
      if (channel === 'WhatsApp') {
        msg = `Hi *${selectedLead.name}*! 👋 This is Rahul from EnrollAI Admissions.\n\nWe saw you were checking out our *${selectedLead.courseInterested}*. \n\nOur program offers 1-on-1 mentorship, an industry-relevant curriculum, and dedicated placement support. Would you like to schedule a quick 10-minute discovery call this week? \n\nLet me know! 😊`;
      } else if (channel === 'Email') {
        msg = `Subject: Kickstart your career in ${selectedLead.courseInterested} - EnrollAI\n\nDear ${selectedLead.name},\n\nThank you for exploring our curriculum. We noticed your academic credentials from ${selectedLead.qualification} align perfectly with the admissions criteria for our ${selectedLead.courseInterested} program.\n\nWe would love to help map out your learning goals. Are you available for a brief discovery session this Thursday?\n\nBest regards,\nRahul Sen\nEnrollAI Admissions`;
      } else {
        msg = `EnrollAI: Hi ${selectedLead.name}! Securing your seat for ${selectedLead.courseInterested} is easier than ever. Apply today for financial scholarships: https://enrollai.edu/apply`;
      }

      setGeneratedMessage(msg);
      if (!silent) {
        setChatLog(prev => [
          ...prev,
          { role: 'user', text: `Generate ${channel} template for ${selectedLead.name}` },
          { role: 'assistant', text: msg }
        ]);
      }
      setIsGenerating(false);
    }, 800);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl text-slate-800 dark:text-white">
          AI Communications Lab
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Draft high-impact messages customized dynamically by AI depending on candidate matching metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Settings Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900 space-y-6 h-fit">
          <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-base">
            Generation Parameters
          </h3>

          {/* Lead Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Select Student</label>
            <div className="relative">
              <select
                value={selectedLeadId}
                onChange={(e) => setSelectedLeadId(e.target.value)}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-4 pr-10 text-sm outline-none appearance-none dark:border-slate-800 dark:bg-slate-900 text-slate-700 dark:text-slate-350"
              >
                {mockLeads.map(l => (
                  <option key={l.id} value={l.id}>{l.name} ({l.id})</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Selected Lead Mini Card */}
          {selectedLead && (
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950 text-xs space-y-2 border border-slate-150 dark:border-slate-850">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-700 dark:text-slate-350">{selectedLead.name}</span>
                <span className="text-[10px] bg-primary-100 text-primary-600 dark:bg-primary-950/40 px-1.5 py-0.5 rounded-md font-medium">Score: {selectedLead.leadScore}</span>
              </div>
              <p className="text-slate-400">{selectedLead.courseInterested}</p>
              <p className="text-slate-400">Current status: <strong className="text-slate-600 dark:text-slate-350 font-semibold">{selectedLead.status}</strong></p>
            </div>
          )}

          {/* Communication Channel */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Target Channel</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setChannel('WhatsApp')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition ${
                  channel === 'WhatsApp'
                    ? 'border-emerald-500 bg-emerald-50/50 text-emerald-600 dark:bg-emerald-950/20'
                    : 'border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-800'
                }`}
              >
                <MessageCircle className="h-5 w-5" />
                <span className="text-[10px] font-semibold mt-1">WhatsApp</span>
              </button>

              <button
                onClick={() => setChannel('Email')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition ${
                  channel === 'Email'
                    ? 'border-primary-500 bg-primary-50/50 text-primary-600 dark:bg-primary-950/20'
                    : 'border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-800'
                }`}
              >
                <Mail className="h-5 w-5" />
                <span className="text-[10px] font-semibold mt-1">Email</span>
              </button>

              <button
                onClick={() => setChannel('SMS')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition ${
                  channel === 'SMS'
                    ? 'border-amber-500 bg-amber-50/50 text-amber-600 dark:bg-amber-950/20'
                    : 'border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-800'
                }`}
              >
                <Smartphone className="h-5 w-5" />
                <span className="text-[10px] font-semibold mt-1">SMS</span>
              </button>
            </div>
          </div>

          {/* AI Prompt override */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Prompt Directive</label>
            <textarea
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              rows={3}
              placeholder="e.g. Include scholarship discount info..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-3 text-xs outline-none focus:border-primary-500 focus:bg-white dark:border-slate-800 dark:bg-slate-950/40 text-slate-700 dark:text-slate-350"
            />
          </div>

          <button
            onClick={() => handleGenerate(false)}
            disabled={isGenerating}
            className="w-full flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-indigo-600 text-white text-sm font-semibold shadow-premium hover:from-primary-700 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {isGenerating ? 'Drafting...' : 'Generate with AI'}
          </button>
        </div>

        {/* Message Workspace Area */}
        <div className="lg:col-span-2 flex flex-col rounded-2xl border border-slate-200 bg-white shadow-premium dark:border-slate-800 dark:bg-slate-900 min-h-[500px]">
          {/* Header */}
          <div className="flex h-14 items-center justify-between border-b border-slate-100 px-6 dark:border-slate-800">
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">Live Editor Workspace</span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                disabled={!generatedMessage}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-650 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-350 dark:hover:bg-slate-850"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                Copy Output
              </button>
              <button
                onClick={() => handleGenerate(false)}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-650 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-350 dark:hover:bg-slate-850"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Regenerate
              </button>
            </div>
          </div>

          {/* ChatGPT conversation area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl px-4 py-3 text-xs bg-slate-50 text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                Hi Coordinator. Switch leads or select WhatsApp/Email/SMS templates on the left. The generator outputs structured copywriting suggestions instantly.
              </div>
            </div>

            {chatLog.map((log, i) => (
              <div key={i} className={`flex ${log.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed whitespace-pre-line shadow ${
                    log.role === 'user'
                      ? 'bg-primary-600 text-white rounded-br-none'
                      : 'bg-slate-100 text-slate-800 dark:bg-slate-850 dark:text-slate-200 rounded-bl-none border dark:border-slate-800'
                  }`}
                >
                  {log.text}
                </div>
              </div>
            ))}

            {isGenerating && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-xs dark:bg-slate-950 text-slate-500">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-primary-500" />
                  Generating personalized curriculum narrative...
                </div>
              </div>
            )}
          </div>

          {/* Bottom Editor Textarea */}
          <div className="border-t border-slate-100 p-4 dark:border-slate-850">
            <textarea
              value={generatedMessage}
              onChange={(e) => setGeneratedMessage(e.target.value)}
              rows={6}
              placeholder="Live template edits..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-xs font-mono outline-none focus:border-primary-500 focus:bg-white dark:border-slate-800 dark:bg-slate-950/40 text-slate-800 dark:text-slate-100"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
