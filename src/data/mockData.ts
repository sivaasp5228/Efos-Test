import { Lead, FollowUpWorkflow, KPIMetrics } from '../types';

export const mockLeads: Lead[] = [
  {
    id: "LND-2026-001",
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    phone: "+91 98765 43210",
    city: "Mumbai",
    qualification: "B.Tech Computer Science (Final Year)",
    courseInterested: "Post Graduate Diploma in Data Science",
    leadSource: "Website",
    leadScore: 92,
    leadCategory: "Hot",
    status: "Interested",
    createdDate: "2026-06-15",
    lastActivity: "2 hours ago",
    aiInsights: "Candidate is highly motivated to switch to Data Science. He was searching for curriculum details, placement statistics, and requested information about scholarship criteria. High matching score based on tech background.",
    notes: "Expressed strong interest in the industry project component. Recommended highlighting placement support in next conversation.",
    timeline: [
      { id: "t1", type: "system", title: "Lead Ingested", description: "Created via Website Enquiry Form", timestamp: "2026-06-15 10:24 AM" },
      { id: "t2", type: "message", title: "Welcome WhatsApp Sent", description: "AI triggered day 1 curriculum overview", timestamp: "2026-06-15 10:25 AM" },
      { id: "t3", type: "call", title: "Outbound Call", description: "Spoke for 8 mins. Verified academic credentials.", timestamp: "2026-06-16 02:30 PM", author: "Rahul Sen" },
      { id: "t4", type: "status_change", title: "Status Updated", description: "Status changed from 'New' to 'Interested'", timestamp: "2026-06-16 02:30 PM", author: "Rahul Sen" },
      { id: "t5", type: "note", title: "Added Note", description: "Interested in payment plan/EMIs. Send financing options.", timestamp: "2026-06-20 04:15 PM", author: "Rahul Sen" }
    ]
  },
  {
    id: "LND-2026-002",
    name: "Diya Patel",
    email: "diya.patel@yahoo.com",
    phone: "+91 87654 32109",
    city: "Ahmedabad",
    qualification: "B.Com Graduate",
    courseInterested: "MBA in Business Analytics",
    leadSource: "Google Forms",
    leadScore: 88,
    leadCategory: "Hot",
    status: "Follow-Up",
    createdDate: "2026-06-14",
    lastActivity: "1 day ago",
    aiInsights: "Strong educational pedigree. Diya has already compared our syllabus with other institutes. Main concerns are fee structure and flexibility. Strong fit for Business Analytics.",
    notes: "Needs confirmation regarding weekend class schedules as she is working part-time.",
    timeline: [
      { id: "t1", type: "system", title: "Lead Ingested", description: "Created via Google Form Campaign", timestamp: "2026-06-14 09:12 AM" },
      { id: "t2", type: "message", title: "Email Sent", description: "Program brochure emailed.", timestamp: "2026-06-14 09:15 AM" },
      { id: "t3", type: "call", title: "Brief Connect", description: "Requested a callback on weekend.", timestamp: "2026-06-15 11:00 AM", author: "Sneha Nair" }
    ]
  },
  {
    id: "LND-2026-003",
    name: "Aditya Verma",
    email: "aditya.v@outlook.com",
    phone: "+91 76543 21098",
    city: "Delhi NCR",
    qualification: "BBA Marketing",
    courseInterested: "Executive PG Program in Digital Marketing",
    leadSource: "Meta Ads",
    leadScore: 45,
    leadCategory: "Cold",
    status: "Contacted",
    createdDate: "2026-06-18",
    lastActivity: "3 days ago",
    aiInsights: "Low profile completeness. Lead clicked an ad but hasn't responded to emails. May be exploring multiple options.",
    notes: "Called twice. Call disconnected. Send follow-up WhatsApp message.",
    timeline: [
      { id: "t1", type: "system", title: "Lead Ingested", description: "Created via Meta Lead Gen Ad", timestamp: "2026-06-18 06:45 PM" },
      { id: "t2", type: "message", title: "Automated SMS", description: "Thank you for showing interest. Click to schedule call.", timestamp: "2026-06-18 06:46 PM" }
    ]
  },
  {
    id: "LND-2026-004",
    name: "Ananya Iyer",
    email: "ananya.iyer@outlook.in",
    phone: "+91 95432 10987",
    city: "Chennai",
    qualification: "M.Sc Statistics",
    courseInterested: "Advanced Certificate in Machine Learning & AI",
    leadSource: "Referrals",
    leadScore: 95,
    leadCategory: "Hot",
    status: "Qualified",
    createdDate: "2026-06-12",
    lastActivity: "4 hours ago",
    aiInsights: "Referred by an alumnus. Highly qualified. Background matches prerequisites perfectly. Ready to apply, looking for scholarship opportunities.",
    notes: "Approved for a 15% scholarship based on M.Sc credentials. Sent scholarship offer letter.",
    timeline: [
      { id: "t1", type: "system", title: "Lead Ingested", description: "Created via Alumnus Referral", timestamp: "2026-06-12 11:30 AM" },
      { id: "t2", type: "call", title: "In-depth Discussion", description: "Explained ML syllabus, projects. Aligned on expectations.", timestamp: "2026-06-13 03:00 PM", author: "Rahul Sen" },
      { id: "t3", type: "status_change", title: "Status Updated", description: "Status changed to 'Qualified'", timestamp: "2026-06-13 03:10 PM", author: "Rahul Sen" }
    ]
  },
  {
    id: "LND-2026-005",
    name: "Rohan Das",
    email: "rohan.das@rediffmail.com",
    phone: "+91 91234 56789",
    city: "Kolkata",
    qualification: "B.Sc Physics Graduate",
    courseInterested: "Post Graduate Diploma in Data Science",
    leadSource: "WhatsApp",
    leadScore: 78,
    leadCategory: "Warm",
    status: "Interested",
    createdDate: "2026-06-10",
    lastActivity: "2 days ago",
    aiInsights: "Moderate engagement. User asked multiple questions on WhatsApp about job guarantees and refund policy. Requires assurance.",
    notes: "Send testimonials and details of refund policy. Highlight career support services.",
    timeline: [
      { id: "t1", type: "system", title: "Lead Ingested", description: "Created via WhatsApp Business API", timestamp: "2026-06-10 01:14 PM" },
      { id: "t2", type: "message", title: "Chatbot Reply", description: "Responded to placement FAQs.", timestamp: "2026-06-10 01:15 PM" }
    ]
  },
  {
    id: "LND-2026-006",
    name: "Meera Reddy",
    email: "meera.reddy@gmail.com",
    phone: "+91 98877 66554",
    city: "Hyderabad",
    qualification: "B.E. Electronics & Communication",
    courseInterested: "Advanced Certificate in Machine Learning & AI",
    leadSource: "Website",
    leadScore: 84,
    leadCategory: "Hot",
    status: "Enrolled",
    createdDate: "2026-06-05",
    lastActivity: "3 days ago",
    aiInsights: "Enrollment complete. Payment verified. Transferred to student success team.",
    notes: "Fee paid in full. Welcome kit dispatched.",
    timeline: [
      { id: "t1", type: "system", title: "Lead Ingested", description: "Created via Website Landing Page", timestamp: "2026-06-05 10:00 AM" },
      { id: "t2", type: "status_change", title: "Status Updated", description: "Changed to Qualified", timestamp: "2026-06-08 12:00 PM" },
      { id: "t3", type: "status_change", title: "Status Updated", description: "Changed to Enrolled", timestamp: "2026-06-19 04:30 PM", author: "Sneha Nair" }
    ]
  },
  {
    id: "LND-2026-007",
    name: "Kabir Mehta",
    email: "kabir.mehta@yahoo.com",
    phone: "+91 88990 11223",
    city: "Pune",
    qualification: "Diploma in Mech Engineering",
    courseInterested: "Post Graduate Diploma in Data Science",
    leadSource: "Meta Ads",
    leadScore: 35,
    leadCategory: "Cold",
    status: "Rejected",
    createdDate: "2026-06-01",
    lastActivity: "1 week ago",
    aiInsights: "Not matching eligibility criteria. Candidate doesn't have a 3 or 4-year degree (only a 2-year diploma) and has low technical aptitude scores.",
    notes: "Rejected due to academic eligibility. Candidate notified.",
    timeline: [
      { id: "t1", type: "system", title: "Lead Ingested", description: "Created via Meta Lead Form", timestamp: "2026-06-01 02:40 PM" },
      { id: "t2", type: "status_change", title: "Status Updated", description: "Changed to Rejected", timestamp: "2026-06-03 11:30 AM", author: "Rahul Sen" }
    ]
  },
  {
    id: "LND-2026-008",
    name: "Sneha Rao",
    email: "sneha.rao@gmail.com",
    phone: "+91 93210 98765",
    city: "Bengaluru",
    qualification: "BCA Graduate",
    courseInterested: "Post Graduate Diploma in Data Science",
    leadSource: "Website",
    leadScore: 89,
    leadCategory: "Hot",
    status: "New",
    createdDate: "2026-06-22",
    lastActivity: "10 mins ago",
    aiInsights: "Recently visited the website, looked at syllabus 3 times, download links visited. Very high purchase intent.",
    notes: "Brand new high intent lead. Initiate contact immediately.",
    timeline: [
      { id: "t1", type: "system", title: "Lead Ingested", description: "Created via Website Syllabus Download", timestamp: "2026-06-22 12:10 PM" }
    ]
  },
  {
    id: "LND-2026-009",
    name: "Arjun Malhotra",
    email: "arjun.malhotra@gmail.com",
    phone: "+91 91122 33445",
    city: "Delhi NCR",
    qualification: "B.Sc Computer Science",
    courseInterested: "MBA in Business Analytics",
    leadSource: "Google Forms",
    leadScore: 72,
    leadCategory: "Warm",
    status: "Contacted",
    createdDate: "2026-06-21",
    lastActivity: "5 hours ago",
    aiInsights: "Wants to switch to MBA track. High financial capacity indicators based on location and background. Main doubt: placements in Delhi region.",
    notes: "Send statistics on Delhi-based recruiters.",
    timeline: [
      { id: "t1", type: "system", title: "Lead Ingested", description: "Created via Lead Capture Form", timestamp: "2026-06-21 03:00 PM" }
    ]
  },
  {
    id: "LND-2026-010",
    name: "Pooja Hegde",
    email: "pooja.h@outlook.com",
    phone: "+91 92233 44556",
    city: "Bengaluru",
    qualification: "B.Tech Biotech",
    courseInterested: "Advanced Certificate in Machine Learning & AI",
    leadSource: "Website",
    leadScore: 81,
    leadCategory: "Hot",
    status: "Interested",
    createdDate: "2026-06-19",
    lastActivity: "12 hours ago",
    aiInsights: "Cross-disciplinary applicant. Wants to apply AI in bioinformatics. High intent, but needs reassuring that mathematical prerequisites can be handled.",
    notes: "Offer preparatory math bridging module detail sheet.",
    timeline: [
      { id: "t1", type: "system", title: "Lead Ingested", description: "Created via Blog Subscription form", timestamp: "2026-06-19 11:20 AM" }
    ]
  }
];

export const mockKPIMetrics: KPIMetrics = {
  totalLeads: 1248,
  totalLeadsTrend: 12.5,
  hotLeads: 312,
  hotLeadsTrend: 8.2,
  qualifiedLeads: 420,
  qualifiedLeadsTrend: 14.8,
  enrollments: 184,
  enrollmentsTrend: 18.2,
  conversionRate: 14.7,
  conversionRateTrend: 4.1
};

export const sourceData = [
  { name: 'Website', value: 450, color: '#3b82f6' },
  { name: 'Google Forms', value: 310, color: '#10b981' },
  { name: 'WhatsApp', value: 240, color: '#8b5cf6' },
  { name: 'Meta Ads', value: 160, color: '#fbbf24' },
  { name: 'Referrals', value: 88, color: '#ec4899' }
];

export const monthlyGrowthData = [
  { month: 'Jan', leads: 400, enrollments: 60 },
  { month: 'Feb', leads: 480, enrollments: 75 },
  { month: 'Mar', leads: 620, enrollments: 90 },
  { month: 'Apr', leads: 780, enrollments: 120 },
  { month: 'May', leads: 950, enrollments: 155 },
  { month: 'Jun', leads: 1248, enrollments: 184 }
];

export const tempDistributionData = [
  { name: 'Hot', value: 312, color: '#ef4444' },
  { name: 'Warm', value: 586, color: '#f59e0b' },
  { name: 'Cold', value: 350, color: '#3b82f6' }
];

export const funnelData = [
  { name: 'New Leads', value: 1248, fill: '#3b82f6' },
  { name: 'Contacted', value: 920, fill: '#60a5fa' },
  { name: 'Interested', value: 640, fill: '#10b981' },
  { name: 'Qualified', value: 420, fill: '#fbbf24' },
  { name: 'Enrolled', value: 184, fill: '#f43f5e' }
];

export const followUpWorkflows: FollowUpWorkflow[] = [
  {
    id: "wf-1",
    day: 1,
    stageName: "Welcome Message",
    channel: "WhatsApp",
    content: "Hi {name}, thank you for choosing EnrollAI! We've received your request for {course}. Here is your syllabus: https://enrollai.edu/syllabus",
    status: "Active"
  },
  {
    id: "wf-2",
    day: 3,
    stageName: "Course Details & ROI",
    channel: "Email",
    subject: "Career Paths & ROI for {course}",
    content: "Hello {name},\n\nMany students ask about placement stats for {course}. Here is a quick breakdown of placements and salaries.\n\nBest,\nEnrollAI Admissions",
    status: "Active"
  },
  {
    id: "wf-3",
    day: 5,
    stageName: "Success Stories",
    channel: "WhatsApp",
    content: "Check out how our alumnus Rahul switched from Mechanical Engineering to a Data Analyst role after completing {course}. Read now: https://enrollai.edu/stories",
    status: "Active"
  },
  {
    id: "wf-4",
    day: 7,
    stageName: "Scholarship & Finance Reminder",
    channel: "SMS",
    content: "EnrollAI: Application deadline for scholarship under {course} is in 2 days. Complete your form to secure up to 20% discount.",
    status: "Active"
  },
  {
    id: "wf-5",
    day: 10,
    stageName: "Final Follow-Up Call Trigger",
    channel: "Email",
    subject: "Final call regarding your application for {course}",
    content: "Hi {name},\n\nWe haven't heard from you. Your application slot for {course} is expiring soon. Let us know if you need assistance.\n\nWarm regards,\nEnrollAI",
    status: "Paused"
  }
];

export const leadStatusStages = [
  { id: "New", title: "New Leads", color: "bg-blue-500/10 border-blue-500 text-blue-700 dark:text-blue-300" },
  { id: "Interested", title: "Interested", color: "bg-indigo-500/10 border-indigo-500 text-indigo-700 dark:text-indigo-300" },
  { id: "Qualified", title: "Qualified", color: "bg-amber-500/10 border-amber-500 text-amber-700 dark:text-amber-300" },
  { id: "Enrolled", title: "Enrolled", color: "bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300" }
];
