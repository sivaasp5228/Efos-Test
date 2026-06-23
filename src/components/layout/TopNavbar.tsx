import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import {
  Search,
  Bell,
  Sparkles,
  Sun,
  Moon,
  Menu,
  ChevronDown,
  LogOut,
  User,
  Shield,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TopNavbarProps {
  setMobileOpen: (open: boolean) => void;
  onOpenAIAssistant: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  setMobileOpen,
  onOpenAIAssistant
}) => {
  const { theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const notifications = [
    { id: 1, title: 'High Lead Score Alert', description: 'Sneha Rao has a lead score of 89/100.', time: '10 mins ago', read: false },
    { id: 2, title: 'Sync Completed', description: 'Google Sheets sync completed successfully.', time: '1 hour ago', read: true },
    { id: 3, title: 'AI Assistant Message', description: 'Drafted 3 follow-up recommendations.', time: '2 hours ago', read: true }
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900/80 md:px-6">
      {/* Mobile Toggle & Search */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-850 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search leads, courses, cities..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-4 text-sm outline-none transition-all focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 dark:border-slate-800 dark:bg-slate-950/40 dark:focus:border-primary-500 dark:focus:bg-slate-900"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center gap-3">
        {/* AI Assistant Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenAIAssistant}
          className="flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-indigo-600 px-4 text-sm font-semibold text-white shadow-premium hover:from-primary-700 hover:to-indigo-700"
        >
          <Sparkles className="h-4 w-4" />
          <span className="hidden sm:inline">Ask AI Helper</span>
        </motion.button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-850"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-850"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-danger-500 animate-pulse" />
          </button>

          <AnimatePresence>
            {notificationsOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setNotificationsOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 z-40 w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <h3 className="font-semibold text-sm">Notifications</h3>
                    <button className="text-xs text-primary-600 dark:text-primary-400 hover:underline">Mark all as read</button>
                  </div>
                  <div className="mt-3 space-y-3">
                    {notifications.map((n) => (
                      <div key={n.id} className="group relative flex flex-col rounded-xl p-2 hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors">
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-semibold ${n.read ? 'text-slate-600 dark:text-slate-400' : 'text-primary-600 dark:text-primary-400'}`}>
                            {n.title}
                          </span>
                          <span className="text-[10px] text-slate-400">{n.time}</span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{n.description}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 p-1 pr-3 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-850"
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
              alt="Profile"
              className="h-8 w-8 rounded-lg object-cover"
            />
            <ChevronDown className="h-4 w-4 text-slate-500" />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <>
                <div className="fixed inset-0 z-35" onClick={() => setProfileOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 z-40 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-sm font-semibold">Priya Nair</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">priya@enrollai.com</p>
                  </div>
                  <div className="p-1 space-y-0.5">
                    <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-350 dark:hover:bg-slate-850">
                      <User className="h-4 w-4" /> My Profile
                    </button>
                    <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-350 dark:hover:bg-slate-850">
                      <Shield className="h-4 w-4" /> Admin Console
                    </button>
                    <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-350 dark:hover:bg-slate-850">
                      <HelpCircle className="h-4 w-4" /> Help Center
                    </button>
                    <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-danger-600 hover:bg-danger-50 dark:text-danger-400 dark:hover:bg-danger-950/20">
                      <LogOut className="h-4 w-4" /> Log Out
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
