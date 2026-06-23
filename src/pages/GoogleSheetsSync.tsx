import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, FileSpreadsheet, Download, CheckCircle, AlertCircle, Database, Calendar } from 'lucide-react';

export const GoogleSheetsSync: React.FC = () => {
  const [syncing, setSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState("2026-06-22 11:30 AM");
  const [syncedCount, setSyncedCount] = useState(1248);

  const logs = [
    { id: "s1", status: "Success", records: 12, time: "2026-06-22 11:30 AM", msg: "Aarav Sharma and 11 others synced." },
    { id: "s2", status: "Success", records: 28, time: "2026-06-21 04:15 PM", msg: "Bulk sync of weekend campaigns completed." },
    { id: "s3", status: "Failed", records: 0, time: "2026-06-20 09:00 AM", msg: "API authentication token expired." }
  ];

  const handleSyncNow = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setLastSyncTime("Just now");
      setSyncedCount(prev => prev + 4);
      alert("Google Sheets synchronized! 4 new leads successfully fetched and cataloged.");
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl text-slate-800 dark:text-white">
          Data Integration Sync
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Sync candidates from spreadsheets, Facebook Lead Forms, and Google forms dynamically.
        </p>
      </div>

      {/* Sync Status Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Connection status */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-premium dark:border-slate-800 dark:bg-slate-900 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sync Connection</span>
            <h3 className="font-display text-xl font-bold text-slate-800 dark:text-white mt-1">Google Sheets API</h3>
            <span className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-emerald-500">
              <CheckCircle className="h-3.5 w-3.5" />
              Connected &amp; Active
            </span>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40">
            <Database className="h-6 w-6" />
          </div>
        </div>

        {/* Sync statistics */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-premium dark:border-slate-800 dark:bg-slate-900 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Synced Records</span>
            <h3 className="font-display text-xl font-bold text-slate-800 dark:text-white mt-1">{syncedCount} Leads</h3>
            <span className="text-xs text-slate-400 block mt-2">Latest sync: {lastSyncTime}</span>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950/40">
            <FileSpreadsheet className="h-6 w-6" />
          </div>
        </div>

        {/* Next Sync Interval */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-premium dark:border-slate-800 dark:bg-slate-900 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Automated Interval</span>
            <h3 className="font-display text-xl font-bold text-slate-800 dark:text-white mt-1">Every 1 Hour</h3>
            <span className="inline-flex items-center gap-1 mt-2 text-xs text-slate-400 font-semibold">
              <Calendar className="h-3.5 w-3.5" />
              Next run: Scheduled at 03:00 PM
            </span>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning-50 text-warning-550 dark:bg-warning-950/40">
            <RefreshCw className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Sync Console Actions */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-premium dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display font-semibold text-slate-850 dark:text-slate-100 text-base mb-4">
          Spreadsheet Sync Panel
        </h3>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <button
            onClick={handleSyncNow}
            disabled={syncing}
            className="flex-1 flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-600 text-white font-semibold shadow hover:bg-primary-700 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Synchronizing with Sheet...' : 'Sync Spreadsheet Now'}
          </button>

          <button className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-850">
            <Download className="h-4 w-4" />
            Download Excel Backup
          </button>
        </div>

        <div className="mt-6 border-t border-slate-150 pt-6 dark:border-slate-800">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Sync Event Logs</h4>
          <div className="space-y-3">
            {logs.map((log) => (
              <div key={log.id} className="flex flex-col gap-2 rounded-xl bg-slate-50/50 p-4 dark:bg-slate-950/30 border dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  {log.status === 'Success' ? (
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                  )}
                  <div>
                    <span className="font-bold text-slate-750 dark:text-slate-205">{log.status === 'Success' ? 'Success' : 'Failed'}</span>
                    <p className="text-slate-400 mt-0.5 leading-normal">{log.msg}</p>
                  </div>
                </div>
                <div className="flex flex-col sm:items-end gap-1 shrink-0">
                  <span className="text-slate-450">{log.time}</span>
                  {log.records > 0 && <span className="text-[10px] text-primary-500 font-bold">{log.records} new records added</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
