export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  qualification: string;
  courseInterested: string;
  leadSource: string;
  leadScore: number; // 0-100
  leadCategory: 'Hot' | 'Warm' | 'Cold';
  status: 'New' | 'Contacted' | 'Interested' | 'Follow-Up' | 'Qualified' | 'Enrolled' | 'Rejected';
  createdDate: string;
  notes?: string;
  timeline?: TimelineItem[];
  aiInsights?: string;
  lastActivity?: string;
}

export interface TimelineItem {
  id: string;
  type: 'status_change' | 'note' | 'message' | 'call' | 'system';
  title: string;
  description: string;
  timestamp: string;
  author?: string;
}

export interface MessageTemplate {
  id: string;
  channel: 'WhatsApp' | 'Email' | 'SMS';
  title: string;
  content: string;
}

export interface FollowUpWorkflow {
  id: string;
  day: number;
  stageName: string;
  channel: 'WhatsApp' | 'Email' | 'SMS';
  subject?: string;
  content: string;
  status: 'Active' | 'Draft' | 'Paused';
}

export interface KPIMetrics {
  totalLeads: number;
  totalLeadsTrend: number;
  hotLeads: number;
  hotLeadsTrend: number;
  qualifiedLeads: number;
  qualifiedLeadsTrend: number;
  enrollments: number;
  enrollmentsTrend: number;
  conversionRate: number;
  conversionRateTrend: number;
}
