import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Download,
  Trash2,
  CheckCircle,
  Eye,
  Edit,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Send,
  Plus,
  MessageSquareText,
  User,
  MapPin,
  GraduationCap,
  Calendar,
  Phone,
  Mail,
  Award
} from 'lucide-react';
import { mockLeads } from '../data/mockData';
import { Lead } from '../types';
import { StatusBadge } from '../components/ui/StatusBadge';
import { CategoryBadge } from '../components/ui/CategoryBadge';
import { Drawer } from '../components/ui/Drawer';

export const Leads: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'name' | 'score' | 'createdDate'>('createdDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Active Lead inside the detail drawer
  const [activeLead, setActiveLead] = useState<Lead | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [newNote, setNewNote] = useState('');

  const itemsPerPage = 6;

  // Compute filters
  const filteredLeads = useMemo(() => {
    return leads
      .filter((lead) => {
        const matchesSearch =
          lead.name.toLowerCase().includes(search.toLowerCase()) ||
          lead.email.toLowerCase().includes(search.toLowerCase()) ||
          lead.city.toLowerCase().includes(search.toLowerCase()) ||
          lead.courseInterested.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
        const matchesCategory = categoryFilter === 'All' || lead.leadCategory === categoryFilter;
        const matchesSource = sourceFilter === 'All' || lead.leadSource === sourceFilter;
        return matchesSearch && matchesStatus && matchesCategory && matchesSource;
      })
      .sort((a, b) => {
        let valA: string | number = '';
        let valB: string | number = '';
        if (sortBy === 'name') {
          valA = a.name;
          valB = b.name;
        } else if (sortBy === 'score') {
          valA = a.leadScore;
          valB = b.leadScore;
        } else if (sortBy === 'createdDate') {
          valA = a.createdDate;
          valB = b.createdDate;
        }

        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
  }, [leads, search, statusFilter, categoryFilter, sourceFilter, sortBy, sortOrder]);

  // Pagination
  const paginatedLeads = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredLeads.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredLeads, currentPage]);

  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);

  // Handlers
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(paginatedLeads.map(l => l.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedRows(prev => [...prev, id]);
    } else {
      setSelectedRows(prev => prev.filter(rId => rId !== id));
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this lead?")) {
      setLeads(prev => prev.filter(l => l.id !== id));
      setSelectedRows(prev => prev.filter(rId => rId !== id));
    }
  };

  const handleBulkDelete = () => {
    if (confirm(`Delete ${selectedRows.length} selected leads?`)) {
      setLeads(prev => prev.filter(l => !selectedRows.includes(l.id)));
      setSelectedRows([]);
    }
  };

  const handleBulkStatusChange = (status: Lead['status']) => {
    setLeads(prev => prev.map(l => selectedRows.includes(l.id) ? { ...l, status } : l));
    setSelectedRows([]);
  };

  const exportCSV = () => {
    const headers = ['Lead ID', 'Name', 'Email', 'Phone', 'City', 'Qualification', 'Course Interested', 'Source', 'Score', 'Category', 'Status', 'Created Date'];
    const rows = filteredLeads.map(l => [
      l.id, l.name, l.email, l.phone, l.city, l.qualification, l.courseInterested, l.leadSource, l.leadScore, l.leadCategory, l.status, l.createdDate
    ]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `EnrollAI_Leads_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const generateAISummary = () => {
    if (!activeLead) return;
    setGeneratingSummary(true);
    setTimeout(() => {
      setAiSummary(`AI SUMMARY FOR ${activeLead.name.toUpperCase()}:\n\n• Target profile matched successfully for Data Science track.\n• Main interest lies in modern career transitions. Engagement velocity is high (activity observed 10 mins ago).\n• Actionable next step: Send scholarship discount reminder structure (valid for 48 hours) to close the qualification pipeline.`);
      setGeneratingSummary(false);
    }, 1200);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim() || !activeLead) return;

    const newTimelineItem = {
      id: Math.random().toString(),
      type: 'note' as const,
      title: 'Added Note',
      description: newNote,
      timestamp: 'Just now',
      author: 'Priya Nair'
    };

    const updatedLeads = leads.map(l => {
      if (l.id === activeLead.id) {
        return {
          ...l,
          notes: newNote,
          timeline: [newTimelineItem, ...(l.timeline || [])]
        };
      }
      return l;
    });

    setLeads(updatedLeads);
    setActiveLead(prev => prev ? { ...prev, notes: newNote, timeline: [newTimelineItem, ...(prev.timeline || [])] } : null);
    setNewNote('');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl text-slate-800 dark:text-white">
            Lead Hub
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage registrations, track profiles, and verify student documentation pipelines.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-350 dark:hover:bg-slate-850"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button className="flex h-10 items-center gap-2 rounded-xl bg-primary-600 px-4 text-sm font-semibold text-white shadow-premium hover:bg-primary-700">
            <Plus className="h-4 w-4" />
            Add Lead
          </button>
        </div>
      </div>

      {/* Search & Filtering Control Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-premium dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student name, email, city or course..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-4 text-sm outline-none transition focus:border-primary-500 focus:bg-white dark:border-slate-800 dark:bg-slate-950/40"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className={`flex h-10 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition ${
                showAdvancedFilters
                  ? 'border-primary-500 bg-primary-50 text-primary-600 dark:border-primary-500 dark:bg-primary-950/20 dark:text-primary-400'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            {/* Sort Dropdown */}
            <div className="relative flex items-center">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="h-10 rounded-xl border border-slate-200 bg-white px-3 pr-8 text-sm outline-none appearance-none dark:border-slate-800 dark:bg-slate-900"
              >
                <option value="createdDate">Sort by Date</option>
                <option value="name">Sort by Name</option>
                <option value="score">Sort by Score</option>
              </select>
              <ChevronDown className="absolute right-3 h-4 w-4 text-slate-400 pointer-events-none" />
            </div>

            <button
              onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400"
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>

        {/* Advanced Filters */}
        <AnimatePresence>
          {showAdvancedFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3 border-t border-slate-100 dark:border-slate-800 mt-4">
                <div>
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Lead Status</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 mt-1"
                  >
                    <option value="All">All Statuses</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Interested">Interested</option>
                    <option value="Follow-Up">Follow-Up</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Enrolled">Enrolled</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Lead Category</label>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 mt-1"
                  >
                    <option value="All">All Categories</option>
                    <option value="Hot">Hot</option>
                    <option value="Warm">Warm</option>
                    <option value="Cold">Cold</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Source</label>
                  <select
                    value={sourceFilter}
                    onChange={(e) => setSourceFilter(e.target.value)}
                    className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 mt-1"
                  >
                    <option value="All">All Sources</option>
                    <option value="Website">Website</option>
                    <option value="Google Forms">Google Forms</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Meta Ads">Meta Ads</option>
                    <option value="Referrals">Referrals</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bulk Operations Toolbar */}
      {selectedRows.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-between rounded-xl bg-slate-900 p-4 text-white dark:bg-slate-800"
        >
          <span className="text-xs sm:text-sm font-semibold">{selectedRows.length} leads selected</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBulkStatusChange('Qualified')}
              className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20 transition"
            >
              <CheckCircle className="h-3.5 w-3.5" />
              Qualify
            </button>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-1.5 rounded-lg bg-danger-600 px-3 py-1.5 text-xs font-semibold hover:bg-danger-700 transition text-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
        </motion.div>
      )}

      {/* Table Section */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-premium dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-bold text-slate-400 uppercase tracking-wider dark:border-slate-800 dark:bg-slate-950/20">
              <th className="p-4 w-12">
                <input
                  type="checkbox"
                  checked={paginatedLeads.length > 0 && paginatedLeads.every(l => selectedRows.includes(l.id))}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="rounded text-primary-600 focus:ring-primary-500 h-4 w-4"
                />
              </th>
              <th className="p-4">Lead Info</th>
              <th className="p-4">Course</th>
              <th className="p-4">City</th>
              <th className="p-4">Score</th>
              <th className="p-4">Category</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {paginatedLeads.map((lead) => (
              <tr
                key={lead.id}
                className="hover:bg-slate-50/30 dark:hover:bg-slate-850/20 transition-colors"
              >
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(lead.id)}
                    onChange={(e) => handleSelectRow(lead.id, e.target.checked)}
                    className="rounded text-primary-600 focus:ring-primary-500 h-4 w-4"
                  />
                </td>
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                      {lead.name}
                    </span>
                    <span className="text-xs text-slate-400 mt-0.5">{lead.email}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-350 line-clamp-1 max-w-[200px]">
                    {lead.courseInterested}
                  </span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-slate-500 dark:text-slate-400">{lead.city}</span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1.5">
                    <span className={`text-sm font-bold ${
                      lead.leadScore >= 80 ? 'text-emerald-500' : lead.leadScore >= 50 ? 'text-amber-500' : 'text-slate-400'
                    }`}>
                      {lead.leadScore}
                    </span>
                    <span className="text-[10px] text-slate-400">/100</span>
                  </div>
                </td>
                <td className="p-4">
                  <CategoryBadge category={lead.leadCategory} />
                </td>
                <td className="p-4">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="p-4">
                  <span className="text-xs text-slate-400">{lead.createdDate}</span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => {
                        setActiveLead(lead);
                        setAiSummary(null);
                      }}
                      className="p-2 text-slate-500 hover:text-primary-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-slate-500 hover:text-amber-500 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(lead.id)}
                      className="p-2 text-slate-500 hover:text-red-500 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {filteredLeads.length === 0 && (
          <div className="flex justify-center p-8 text-center">
            <span className="text-sm text-slate-400">No leads match your filter parameters.</span>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-slate-400">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredLeads.length)} of {filteredLeads.length} leads
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`h-8 w-8 rounded-lg text-xs font-semibold transition ${
                  currentPage === i + 1
                    ? 'bg-primary-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Right Drawer Side Panel for Lead Details */}
      <Drawer
        isOpen={activeLead !== null}
        onClose={() => {
          setActiveLead(null);
          setAiSummary(null);
        }}
        title="Student Enrollment Profile"
      >
        {activeLead && (
          <div className="space-y-6">
            {/* Header Details Card */}
            <div className="flex flex-col gap-4 rounded-2xl bg-slate-50 p-6 dark:bg-slate-950">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-800 dark:text-white">{activeLead.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{activeLead.id}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <CategoryBadge category={activeLead.leadCategory} />
                  <span className="text-xs text-slate-400 mt-1">Score: <strong className="text-slate-800 dark:text-white font-bold">{activeLead.leadScore}/100</strong></span>
                </div>
              </div>

              {/* Core Details Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-slate-600 dark:text-slate-350 truncate">{activeLead.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-slate-600 dark:text-slate-350">{activeLead.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-slate-600 dark:text-slate-350">{activeLead.city}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-slate-600 dark:text-slate-350">Created {activeLead.createdDate}</span>
                </div>
              </div>
            </div>

            {/* Program Interest */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Academic Profile &amp; Interest</h4>
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-350">
                  <GraduationCap className="h-4 w-4 text-slate-400" />
                  <span>Qualification: <strong>{activeLead.qualification}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-350 border-t pt-2 dark:border-slate-850">
                  <Award className="h-4 w-4 text-slate-400" />
                  <span>Program: <strong>{activeLead.courseInterested}</strong></span>
                </div>
              </div>
            </div>

            {/* AI Insights & Summary */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">AI Matching Analytics</h4>
                <button
                  onClick={generateAISummary}
                  disabled={generatingSummary}
                  className="flex items-center gap-1 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline disabled:opacity-50"
                >
                  <Sparkles className="h-3 w-3 animate-spin-slow" />
                  {generatingSummary ? 'Generating...' : 'Generate AI Summary'}
                </button>
              </div>

              <div className="rounded-xl border border-primary-100 bg-gradient-to-r from-primary-50/20 to-indigo-50/20 p-4 dark:border-primary-900/30 space-y-3">
                <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed">
                  {activeLead.aiInsights}
                </p>
                {aiSummary && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="border-t border-primary-100 dark:border-primary-900/30 pt-3 text-xs text-indigo-600 dark:text-indigo-400 whitespace-pre-line font-medium leading-relaxed"
                  >
                    {aiSummary}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Activity History Timeline */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Engagement Timeline</h4>
              <div className="relative border-l-2 border-slate-200 dark:border-slate-800 pl-4 space-y-4 ml-2">
                {activeLead.timeline?.map((item) => (
                  <div key={item.id} className="relative">
                    <span className="absolute -left-[23px] top-1 flex h-2 w-2 rounded-full bg-primary-600 ring-4 ring-white dark:ring-slate-900" />
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700 dark:text-slate-350">{item.title}</span>
                      <span className="text-slate-400">{item.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-normal">{item.description}</p>
                    {item.author && <span className="text-[10px] text-slate-500 block mt-0.5">By {item.author}</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Notes Form */}
            <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Admissions Notes</h4>
              <form onSubmit={handleAddNote} className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Type a new coordinator note..."
                  className="flex-1 h-9 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs outline-none focus:border-primary-500 focus:bg-white dark:border-slate-850 dark:bg-slate-950"
                />
                <button
                  type="submit"
                  className="flex h-9 items-center justify-center rounded-lg bg-primary-600 px-4 text-xs font-semibold text-white shadow hover:bg-primary-700 shrink-0"
                >
                  <Send className="h-3.5 w-3.5 mr-1" />
                  Save Note
                </button>
              </form>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};
