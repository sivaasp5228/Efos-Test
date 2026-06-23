import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Sparkles, Database, Bell, Shield, Check, Save } from 'lucide-react';

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'ai' | 'api' | 'notifications'>('profile');
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    }, 1000);
  };

  const tabs = [
    { id: 'profile', label: 'General Profile', icon: User },
    { id: 'ai', label: 'AI Configuration', icon: Sparkles },
    { id: 'api', label: 'API Integrations', icon: Database },
    { id: 'notifications', label: 'Notification Rules', icon: Bell }
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl text-slate-800 dark:text-white">
          System Preferences
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Configure matching score thresholds, AI tone guidelines, and webhook sync configs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1 flex flex-col gap-1 border-r border-slate-200 dark:border-slate-850 pr-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-primary-50 text-primary-600 dark:bg-primary-950/40 dark:text-primary-400'
                  : 'text-slate-650 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-850'
              }`}
            >
              <tab.icon className="h-4.5 w-4.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content Panel */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900">
          <form onSubmit={handleSave} className="space-y-6">
            {activeTab === 'profile' && (
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">Coordinator Identity</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-400">Full Name</label>
                    <input
                      type="text"
                      defaultValue="Priya Nair"
                      className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 text-sm outline-none mt-1 focus:border-primary-500 focus:bg-white dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400">Email Address</label>
                    <input
                      type="email"
                      defaultValue="priya@enrollai.com"
                      className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 text-sm outline-none mt-1 focus:border-primary-500 focus:bg-white dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400">Coordinator Role</label>
                    <input
                      type="text"
                      defaultValue="Admissions Director"
                      disabled
                      className="h-10 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 text-sm outline-none mt-1 dark:border-slate-800 dark:bg-slate-950/60 text-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400">Access Key</label>
                    <input
                      type="password"
                      defaultValue="••••••••••••••••"
                      disabled
                      className="h-10 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 text-sm outline-none mt-1 dark:border-slate-800 dark:bg-slate-950/60 text-slate-400"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">AI Assistant Directives</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-400">Match score threshold (Min score for Hot status)</label>
                    <input
                      type="number"
                      defaultValue={80}
                      className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 text-sm outline-none mt-1 focus:border-primary-500 focus:bg-white dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400">Admissions Conversational Tone</label>
                    <select
                      defaultValue="Professional"
                      className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none mt-1 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <option value="Professional">Professional &amp; Authoritative</option>
                      <option value="Casual">Warm &amp; Friendly</option>
                      <option value="Direct">Urgent &amp; Direct</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">Webhooks &amp; Spreadsheets</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-400">Google Sheet Shareable URL</label>
                    <input
                      type="text"
                      defaultValue="https://docs.google.com/spreadsheets/d/1XyZ_enrollai_campaign/edit"
                      className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 text-sm outline-none mt-1 focus:border-primary-500 focus:bg-white dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-400">Meta Webhook Target URI</label>
                    <input
                      type="text"
                      defaultValue="https://api.enrollai.com/hooks/v1/fb-leads"
                      className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 text-sm outline-none mt-1 focus:border-primary-500 focus:bg-white dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">Automation Trigger Rules</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl border dark:border-slate-800">
                    <div>
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">High-intent Lead Alerts</span>
                      <p className="text-[11px] text-slate-450 mt-0.5">Send a real-time sound notification when a lead scores &gt; 85.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded text-primary-600 focus:ring-primary-500 h-4.5 w-4.5" />
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl border dark:border-slate-800">
                    <div>
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Daily Digest Report</span>
                      <p className="text-[11px] text-slate-450 mt-0.5">E-mail a daily PDF summary of candidate conversions at 08:00 PM.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded text-primary-600 focus:ring-primary-500 h-4.5 w-4.5" />
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl border dark:border-slate-800">
                    <div>
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">WhatsApp Automated Follow-up</span>
                      <p className="text-[11px] text-slate-450 mt-0.5">Trigger Day 1 automated message templates instantly when leads land in database.</p>
                    </div>
                    <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500 h-4.5 w-4.5" />
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="flex items-center justify-between border-t border-slate-150 pt-4 dark:border-slate-800">
              <span className="text-xs text-slate-400">EnrollAI CRM Platform v1.2.6</span>
              <button
                type="submit"
                disabled={saving}
                className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-primary-600 px-5 text-xs font-semibold text-white hover:bg-primary-700 shadow disabled:opacity-50"
              >
                {savedSuccess ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Saved Successfully!
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    {saving ? 'Saving...' : 'Save Settings'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
