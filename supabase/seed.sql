-- ============================================================================
-- EnrollAI CRM — Seed Data
-- 20+ realistic Indian student leads with follow-ups, messages & enrollments
-- ============================================================================

-- ============================================================================
-- 1. LEADS (25 records)
-- ============================================================================

INSERT INTO leads (full_name, email, phone, city, qualification, course_interest, source, status, lead_score, lead_category, assigned_admin, notes, last_contacted_at, next_followup_at, conversion_probability)
VALUES
  ('Aarav Sharma',       'aarav.sharma@gmail.com',       '+919876543210', 'Mumbai',       'B.Tech Computer Science (Final Year)', 'Post Graduate Diploma in Data Science',         'Website',      'Interested',  92, 'Hot',  'Priya Nair', 'Strong interest in industry project component. Highlight placement support.',             now() - interval '2 hours',  now() + interval '2 days',  85.50),
  ('Diya Patel',         'diya.patel@yahoo.com',         '+918765432109', 'Ahmedabad',    'B.Com Graduate',                       'MBA in Business Analytics',                     'Google Forms', 'Follow-Up',   88, 'Hot',  'Priya Nair', 'Needs weekend class schedule confirmation. Working part-time.',                           now() - interval '1 day',    now() + interval '1 day',   78.00),
  ('Aditya Verma',       'aditya.v@outlook.com',         '+917654321098', 'Delhi NCR',    'BBA Marketing',                        'Executive PG Program in Digital Marketing',     'Meta Ads',     'Contacted',   45, 'Cold', 'Rahul Sen',  'Called twice. No response. Send WhatsApp follow-up.',                                    now() - interval '3 days',   now() + interval '3 days',  22.00),
  ('Ananya Iyer',        'ananya.iyer@outlook.in',       '+919543210987', 'Chennai',      'M.Sc Statistics',                      'Advanced Certificate in Machine Learning & AI', 'Referrals',    'Qualified',   95, 'Hot',  'Rahul Sen',  'Approved for 15% scholarship. Offer letter sent.',                                       now() - interval '4 hours',  now() + interval '1 day',   92.00),
  ('Rohan Das',          'rohan.das@rediffmail.com',     '+919123456789', 'Kolkata',      'B.Sc Physics Graduate',                'Post Graduate Diploma in Data Science',         'WhatsApp',     'Interested',  78, 'Warm', 'Priya Nair', 'Wants refund policy details and job guarantee information.',                              now() - interval '2 days',   now() + interval '2 days',  55.00),
  ('Meera Reddy',        'meera.reddy@gmail.com',        '+919887766554', 'Hyderabad',    'B.E. Electronics & Communication',     'Advanced Certificate in Machine Learning & AI', 'Website',      'Enrolled',    84, 'Hot',  'Sneha Nair', 'Fee paid in full. Welcome kit dispatched.',                                               now() - interval '3 days',   NULL,                       98.00),
  ('Kabir Mehta',        'kabir.mehta@yahoo.com',        '+918899011223', 'Pune',         'Diploma in Mech Engineering',          'Post Graduate Diploma in Data Science',         'Meta Ads',     'Rejected',    35, 'Cold', 'Rahul Sen',  'Rejected: Does not meet 3-year degree eligibility.',                                     now() - interval '1 week',   NULL,                       5.00),
  ('Sneha Rao',          'sneha.rao@gmail.com',          '+919321098765', 'Bengaluru',    'BCA Graduate',                         'Post Graduate Diploma in Data Science',         'Website',      'New',         89, 'Hot',  'Priya Nair', 'Brand new high intent lead. Visited syllabus 3 times.',                                  NULL,                        now(),                      72.00),
  ('Arjun Malhotra',     'arjun.malhotra@gmail.com',     '+919112233445', 'Delhi NCR',    'B.Sc Computer Science',                'MBA in Business Analytics',                     'Google Forms', 'Contacted',   72, 'Warm', 'Sneha Nair', 'Wants placement statistics for Delhi NCR recruiters.',                                   now() - interval '5 hours',  now() + interval '3 days',  48.00),
  ('Pooja Hegde',        'pooja.h@outlook.com',          '+919223344556', 'Bengaluru',    'B.Tech Biotech',                       'Advanced Certificate in Machine Learning & AI', 'Website',      'Interested',  81, 'Hot',  'Priya Nair', 'Cross-disciplinary applicant. Offer math bridging module.',                              now() - interval '12 hours', now() + interval '2 days',  65.00),
  ('Vivek Krishnan',     'vivek.k@gmail.com',            '+919334455667', 'Kochi',        'B.Tech IT',                            'Post Graduate Diploma in Data Science',         'Referrals',    'Qualified',   90, 'Hot',  'Rahul Sen',  'Referred by alumnus Suresh. Strong coding background.',                                  now() - interval '6 hours',  now() + interval '1 day',   88.00),
  ('Priyanka Singh',     'priyanka.s@hotmail.com',       '+919445566778', 'Lucknow',      'B.A. Economics',                       'MBA in Business Analytics',                     'Google Forms', 'New',         58, 'Warm', 'Priya Nair', 'Downloaded brochure. Has not filled full form.',                                         NULL,                        now() + interval '1 day',   35.00),
  ('Siddharth Joshi',    'sid.joshi@gmail.com',          '+919556677889', 'Jaipur',       'B.Tech Electrical',                    'Executive PG Program in Digital Marketing',     'Meta Ads',     'Contacted',   42, 'Cold', 'Sneha Nair', 'Clicked ad but email bounced. Verify contact details.',                                  now() - interval '4 days',   now() + interval '5 days',  18.00),
  ('Neha Gupta',         'neha.gupta@gmail.com',         '+919667788990', 'Chandigarh',   'MCA',                                  'Advanced Certificate in Machine Learning & AI', 'Website',      'Interested',  86, 'Hot',  'Rahul Sen',  'Strong technical skills. Looking for weekend batch.',                                    now() - interval '1 day',    now() + interval '2 days',  74.00),
  ('Rahul Bose',         'rahul.bose@yahoo.in',          '+919778899001', 'Kolkata',      'B.Com Honours',                        'MBA in Business Analytics',                     'WhatsApp',     'Follow-Up',   65, 'Warm', 'Priya Nair', 'Requested fee breakdown. Send EMI calculator link.',                                     now() - interval '2 days',   now() + interval '1 day',   42.00),
  ('Anjali Deshmukh',    'anjali.d@outlook.com',         '+919889900112', 'Nagpur',       'B.Sc Computer Science',                'Post Graduate Diploma in Data Science',         'Google Forms', 'Qualified',   83, 'Hot',  'Sneha Nair', 'Qualified after aptitude test. Schedule counselling.',                                   now() - interval '8 hours',  now() + interval '1 day',   80.00),
  ('Karthik Nair',       'karthik.n@gmail.com',          '+919990011223', 'Trivandrum',   'B.Tech Mechanical',                    'Executive PG Program in Digital Marketing',     'Referrals',    'Interested',  70, 'Warm', 'Rahul Sen',  'Career switcher. Wants to understand digital marketing scope.',                          now() - interval '1 day',    now() + interval '3 days',  50.00),
  ('Tanvi Saxena',       'tanvi.s@gmail.com',            '+918801122334', 'Indore',       'B.Des Communication Design',           'Executive PG Program in Digital Marketing',     'Website',      'New',         76, 'Warm', 'Priya Nair', 'Registered via blog. Creative background.',                                               NULL,                        now() + interval '1 day',   52.00),
  ('Manish Tiwari',      'manish.t@yahoo.com',           '+918912233445', 'Bhopal',       'B.E. Computer Science',                'Advanced Certificate in Machine Learning & AI', 'Meta Ads',     'Contacted',   60, 'Warm', 'Sneha Nair', 'Expressed interest in AI. Price is main concern.',                                       now() - interval '3 days',   now() + interval '4 days',  38.00),
  ('Riya Chatterjee',    'riya.c@gmail.com',             '+918023344556', 'Kolkata',      'M.A. English Literature',              'MBA in Business Analytics',                     'WhatsApp',     'New',         40, 'Cold', 'Rahul Sen',  'Non-technical background. Needs prerequisites clarification.',                           NULL,                        now() + interval '2 days',  20.00),
  ('Deepak Rajput',      'deepak.r@outlook.in',          '+918134455667', 'Udaipur',      'B.Tech Civil',                         'Post Graduate Diploma in Data Science',         'Google Forms', 'Interested',  74, 'Warm', 'Priya Nair', 'Career switcher from civil engineering. Motivated.',                                     now() - interval '1 day',    now() + interval '2 days',  56.00),
  ('Ishita Kapoor',      'ishita.k@gmail.com',           '+918245566778', 'Delhi NCR',    'B.Sc Mathematics',                     'Advanced Certificate in Machine Learning & AI', 'Website',      'Qualified',   91, 'Hot',  'Sneha Nair', 'Strong math foundation. Perfect fit for ML track.',                                     now() - interval '3 hours',  now() + interval '1 day',   90.00),
  ('Vikram Choudhary',   'vikram.c@hotmail.com',         '+918356677889', 'Ahmedabad',    'B.Tech IT',                            'Post Graduate Diploma in Data Science',         'Referrals',    'Follow-Up',   68, 'Warm', 'Rahul Sen',  'Waiting for employer reimbursement approval.',                                           now() - interval '5 days',   now() + interval '3 days',  45.00),
  ('Shreya Kulkarni',    'shreya.k@gmail.com',           '+918467788990', 'Pune',         'BCA',                                  'Executive PG Program in Digital Marketing',     'Website',      'Enrolled',    80, 'Hot',  'Priya Nair', 'Enrolled. First EMI received. Welcome session scheduled.',                               now() - interval '2 days',   NULL,                       97.00),
  ('Aakash Pandey',      'aakash.p@yahoo.com',           '+918578899001', 'Varanasi',     'B.Sc Physics',                         'Post Graduate Diploma in Data Science',         'Meta Ads',     'Contacted',   48, 'Cold', 'Sneha Nair', 'Responded to ad. Language preference: Hindi. Assign Hindi counselor.',                   now() - interval '4 days',   now() + interval '5 days',  25.00);


-- ============================================================================
-- 2. FOLLOW-UPS (sample automated sequences)
-- ============================================================================

INSERT INTO follow_ups (lead_id, followup_day, message_type, message_content, status, scheduled_at, sent_at, response_received, response_text)
SELECT
  l.id, 1, 'WhatsApp',
  format('Hi %s! 👋 Thank you for showing interest in %s. Here is the curriculum overview: https://enrollai.edu/syllabus', l.full_name, l.course_interest),
  'Sent', l.created_at + interval '10 minutes', l.created_at + interval '11 minutes', false, NULL
FROM leads l WHERE l.status NOT IN ('New');

INSERT INTO follow_ups (lead_id, followup_day, message_type, message_content, status, scheduled_at, sent_at, response_received, response_text)
SELECT
  l.id, 3, 'Email',
  format('Dear %s, here are career paths and ROI insights for %s. Schedule a free discovery call: https://enrollai.edu/book', l.full_name, l.course_interest),
  'Sent', l.created_at + interval '3 days', l.created_at + interval '3 days 1 hour', true, 'Thanks, I will check this out!'
FROM leads l WHERE l.status IN ('Interested', 'Follow-Up', 'Qualified', 'Enrolled');

INSERT INTO follow_ups (lead_id, followup_day, message_type, message_content, status, scheduled_at)
SELECT
  l.id, 5, 'WhatsApp',
  format('Hi %s, check out how our alumnus transitioned to a %s role after completing the program! Read now: https://enrollai.edu/stories', l.full_name, l.course_interest),
  'Pending', now() + interval '2 days'
FROM leads l WHERE l.status IN ('Interested', 'Follow-Up');


-- ============================================================================
-- 3. AI MESSAGES (sample generated drafts)
-- ============================================================================

INSERT INTO ai_messages (lead_id, channel, prompt_used, generated_message, model_used)
SELECT
  l.id, 'WhatsApp',
  format('Generate a personalized WhatsApp message for %s interested in %s emphasizing placement support.', l.full_name, l.course_interest),
  format('Hi *%s*! 👋 This is EnrollAI Admissions. We noticed your interest in *%s*. Our program offers 1-on-1 mentorship and dedicated placement support with 95%% placement rate. Would you like to schedule a discovery call? 😊', l.full_name, l.course_interest),
  'gpt-4o'
FROM leads l WHERE l.lead_category = 'Hot' LIMIT 6;

INSERT INTO ai_messages (lead_id, channel, prompt_used, generated_message, model_used)
SELECT
  l.id, 'Email',
  format('Draft a formal email for %s about %s including scholarship information.', l.full_name, l.course_interest),
  format('Subject: Exclusive Scholarship Opportunity — %s\n\nDear %s,\n\nWe are pleased to inform you that you are eligible for a scholarship of up to 20%% on %s. Apply before the deadline to secure your seat.\n\nBest regards,\nEnrollAI Admissions', l.course_interest, l.full_name, l.course_interest),
  'gpt-4o'
FROM leads l WHERE l.status IN ('Qualified', 'Interested') LIMIT 5;


-- ============================================================================
-- 4. ACTIVITY LOGS (sample audit entries)
-- ============================================================================

INSERT INTO activity_logs (lead_id, activity_type, description, performed_by, created_at)
SELECT l.id, 'Lead Created',
  format('New lead %s ingested from %s', l.full_name, l.source),
  'system', l.created_at
FROM leads l;

INSERT INTO activity_logs (lead_id, activity_type, description, performed_by, created_at)
SELECT l.id, 'AI Message Generated',
  format('WhatsApp message drafted for %s', l.full_name),
  'Priya Nair', l.created_at + interval '15 minutes'
FROM leads l WHERE l.lead_category = 'Hot' LIMIT 6;

INSERT INTO activity_logs (lead_id, activity_type, description, performed_by, created_at)
SELECT l.id, 'Enrollment Confirmed',
  format('%s enrolled in %s', l.full_name, l.course_interest),
  'Sneha Nair', l.created_at + interval '7 days'
FROM leads l WHERE l.status = 'Enrolled';


-- ============================================================================
-- 5. ENROLLMENTS (for enrolled students)
-- ============================================================================

INSERT INTO enrollments (lead_id, enrollment_status, enrolled_course, admission_date, payment_status, remarks)
SELECT
  l.id, 'Enrolled', l.course_interest, CURRENT_DATE - interval '3 days', 'Completed',
  format('%s — Full payment received. Welcome kit dispatched.', l.full_name)
FROM leads l WHERE l.email = 'meera.reddy@gmail.com';

INSERT INTO enrollments (lead_id, enrollment_status, enrolled_course, admission_date, payment_status, remarks)
SELECT
  l.id, 'Enrolled', l.course_interest, CURRENT_DATE - interval '2 days', 'Partial',
  format('%s — First EMI received. Welcome session scheduled.', l.full_name)
FROM leads l WHERE l.email = 'shreya.k@gmail.com';

INSERT INTO enrollments (lead_id, enrollment_status, enrolled_course, admission_date, payment_status, remarks)
SELECT
  l.id, 'Qualified', l.course_interest, NULL, 'Pending',
  format('%s — Qualified. Awaiting fee payment.', l.full_name)
FROM leads l WHERE l.status = 'Qualified' AND l.email NOT IN ('meera.reddy@gmail.com', 'shreya.k@gmail.com');


-- ============================================================================
-- 6. NOTIFICATIONS (sample in-app alerts)
-- ============================================================================

INSERT INTO notifications (title, description, type, is_read, created_at)
VALUES
  ('High Lead Score Alert',       'Sneha Rao has a lead score of 89/100. Initiate contact immediately.',              'Warning',  false, now() - interval '10 minutes'),
  ('Google Sheets Sync Complete', 'Successfully synced 12 new leads from admissions spreadsheet.',                     'Success',  true,  now() - interval '1 hour'),
  ('AI Drafts Ready',            '3 new follow-up message templates have been generated and are awaiting review.',     'Info',     true,  now() - interval '2 hours'),
  ('Enrollment Confirmed',       'Meera Reddy has completed full payment for ML & AI Certificate.',                   'Success',  true,  now() - interval '3 days'),
  ('Follow-Up Overdue',          '4 leads have overdue follow-ups. Review the Follow-Ups dashboard.',                 'Error',    false, now() - interval '30 minutes'),
  ('New Lead Batch Arrived',     '8 new leads from Meta Ads campaign "June Data Science Push" are ready for review.', 'Info',     false, now() - interval '45 minutes');


-- ============================================================================
-- 7. GOOGLE SHEET SYNC LOGS (sample history)
-- ============================================================================

INSERT INTO google_sheet_sync_logs (sync_status, total_records, synced_records, failed_records, sync_started_at, sync_completed_at, remarks)
VALUES
  ('Success', 12,  12, 0, now() - interval '1 hour',    now() - interval '59 minutes', 'Aarav Sharma and 11 others synced successfully.'),
  ('Success', 28,  28, 0, now() - interval '1 day',     now() - interval '23 hours',   'Bulk sync of weekend campaigns completed.'),
  ('Failed',   0,   0, 0, now() - interval '2 days',    now() - interval '2 days',     'API authentication token expired. Renewed and rescheduled.'),
  ('Success', 45,  44, 1, now() - interval '5 days',    now() - interval '5 days',     'One duplicate email skipped: kabir.mehta@yahoo.com.'),
  ('Running',  8,   3, 0, now() - interval '5 minutes', NULL,                          'Currently processing Meta Ads June campaign batch.');


-- ============================================================================
-- SEED DATA COMPLETE ✅
-- ============================================================================
