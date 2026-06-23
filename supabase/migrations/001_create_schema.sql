-- ============================================================================
-- EnrollAI CRM — Supabase PostgreSQL Database Schema
-- Migration: 001_create_schema.sql
-- Description: Complete production-grade schema for AI-Powered Student
--              Lead Qualification & Enrollment Automation Platform
-- ============================================================================

-- ============================================================================
-- 1. ENUM TYPES
-- ============================================================================

-- Lead lifecycle status
CREATE TYPE lead_status AS ENUM (
  'New',
  'Contacted',
  'Interested',
  'Follow-Up',
  'Qualified',
  'Enrolled',
  'Rejected'
);

-- Lead temperature category
CREATE TYPE lead_category AS ENUM (
  'Hot',
  'Warm',
  'Cold'
);

-- Communication channel
CREATE TYPE message_channel AS ENUM (
  'WhatsApp',
  'Email',
  'SMS'
);

-- Follow-up dispatch status
CREATE TYPE followup_status AS ENUM (
  'Pending',
  'Sent',
  'Responded',
  'Failed'
);

-- Enrollment lifecycle status
CREATE TYPE enrollment_status AS ENUM (
  'Pending',
  'Qualified',
  'Enrolled',
  'Cancelled'
);

-- Payment lifecycle status
CREATE TYPE payment_status AS ENUM (
  'Pending',
  'Partial',
  'Completed'
);

-- Notification severity type
CREATE TYPE notification_type AS ENUM (
  'Info',
  'Success',
  'Warning',
  'Error'
);

-- Google Sheets sync job status
CREATE TYPE sync_status AS ENUM (
  'Running',
  'Success',
  'Failed'
);


-- ============================================================================
-- 2. EXTENSION: UUID generation
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- ============================================================================
-- 3. TABLES
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 3.1 leads — Primary entity storing all incoming student leads
-- ---------------------------------------------------------------------------

CREATE TABLE leads (
  id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name             TEXT        NOT NULL,
  email                 TEXT        NOT NULL,
  phone                 TEXT        NOT NULL,
  city                  TEXT,
  qualification         TEXT,
  course_interest       TEXT,
  source                TEXT,                         -- Website, Google Forms, WhatsApp, Meta Ads, Referrals
  status                lead_status NOT NULL DEFAULT 'New',
  lead_score            INTEGER     NOT NULL DEFAULT 0 CHECK (lead_score >= 0 AND lead_score <= 100),
  lead_category         lead_category NOT NULL DEFAULT 'Cold',
  assigned_admin        TEXT,
  notes                 TEXT,
  last_contacted_at     TIMESTAMPTZ,
  next_followup_at      TIMESTAMPTZ,
  is_hot_lead           BOOLEAN     NOT NULL DEFAULT false,
  conversion_probability NUMERIC(5,2) DEFAULT 0.00 CHECK (conversion_probability >= 0 AND conversion_probability <= 100),
  created_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT now(),

  -- Unique constraints
  CONSTRAINT leads_email_unique UNIQUE (email),
  CONSTRAINT leads_phone_unique UNIQUE (phone)
);

COMMENT ON TABLE  leads IS 'Primary CRM entity — stores all incoming student leads with scoring, categorization, and lifecycle status.';
COMMENT ON COLUMN leads.lead_score IS 'AI-computed score 0–100 reflecting qualification probability.';
COMMENT ON COLUMN leads.conversion_probability IS 'ML-predicted percentage likelihood of enrollment conversion.';


-- ---------------------------------------------------------------------------
-- 3.2 follow_ups — Tracks every follow-up communication touchpoint
-- ---------------------------------------------------------------------------

CREATE TABLE follow_ups (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id           UUID            NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  followup_day      INTEGER         NOT NULL CHECK (followup_day >= 1),  -- Day 1, 3, 5, 7, 10 ...
  message_type      message_channel NOT NULL,
  message_content   TEXT            NOT NULL,
  status            followup_status NOT NULL DEFAULT 'Pending',
  scheduled_at      TIMESTAMPTZ     NOT NULL,
  sent_at           TIMESTAMPTZ,
  response_received BOOLEAN         NOT NULL DEFAULT false,
  response_text     TEXT,
  created_at        TIMESTAMPTZ     NOT NULL DEFAULT now()
);

COMMENT ON TABLE follow_ups IS 'Automated & manual follow-up sequence records linked to student leads.';


-- ---------------------------------------------------------------------------
-- 3.3 ai_messages — AI-generated message drafts per lead & channel
-- ---------------------------------------------------------------------------

CREATE TABLE ai_messages (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id           UUID            NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  channel           message_channel NOT NULL,
  prompt_used       TEXT            NOT NULL,
  generated_message TEXT            NOT NULL,
  model_used        TEXT            NOT NULL DEFAULT 'gpt-4o',
  generated_at      TIMESTAMPTZ     NOT NULL DEFAULT now()
);

COMMENT ON TABLE ai_messages IS 'Stores every AI-generated communication draft for auditing and template reuse.';


-- ---------------------------------------------------------------------------
-- 3.4 activity_logs — Full audit trail for every admin action
-- ---------------------------------------------------------------------------

CREATE TABLE activity_logs (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id       UUID REFERENCES leads(id) ON DELETE SET NULL,  -- Nullable: some logs may not be lead-specific
  activity_type TEXT        NOT NULL,   -- e.g. 'Lead Created', 'Status Updated', 'AI Message Generated'
  description   TEXT,
  performed_by  TEXT        NOT NULL DEFAULT 'system',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE activity_logs IS 'Immutable audit log capturing every system and admin action.';


-- ---------------------------------------------------------------------------
-- 3.5 enrollments — Final enrollment lifecycle management
-- ---------------------------------------------------------------------------

CREATE TABLE enrollments (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id           UUID              NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  enrollment_status enrollment_status NOT NULL DEFAULT 'Pending',
  enrolled_course   TEXT              NOT NULL,
  admission_date    DATE,
  payment_status    payment_status    NOT NULL DEFAULT 'Pending',
  remarks           TEXT,
  created_at        TIMESTAMPTZ       NOT NULL DEFAULT now(),

  -- One enrollment record per lead
  CONSTRAINT enrollments_lead_unique UNIQUE (lead_id)
);

COMMENT ON TABLE enrollments IS 'Tracks the formal enrollment lifecycle from qualification through payment completion.';


-- ---------------------------------------------------------------------------
-- 3.6 notifications — In-app notification center
-- ---------------------------------------------------------------------------

CREATE TABLE notifications (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title       TEXT              NOT NULL,
  description TEXT,
  type        notification_type NOT NULL DEFAULT 'Info',
  is_read     BOOLEAN           NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ       NOT NULL DEFAULT now()
);

COMMENT ON TABLE notifications IS 'In-app notification records displayed in the admin bell dropdown.';


-- ---------------------------------------------------------------------------
-- 3.7 google_sheet_sync_logs — Google Sheets synchronization audit
-- ---------------------------------------------------------------------------

CREATE TABLE google_sheet_sync_logs (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sync_status       sync_status NOT NULL DEFAULT 'Running',
  total_records     INTEGER     NOT NULL DEFAULT 0,
  synced_records    INTEGER     NOT NULL DEFAULT 0,
  failed_records    INTEGER     NOT NULL DEFAULT 0,
  sync_started_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  sync_completed_at TIMESTAMPTZ,
  remarks           TEXT
);

COMMENT ON TABLE google_sheet_sync_logs IS 'Audit trail for every Google Sheets data synchronization job.';


-- ============================================================================
-- 4. AUTO-UPDATE TRIGGER for leads.updated_at
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_leads_updated_at
  BEFORE UPDATE ON leads
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();


-- ============================================================================
-- 5. AUTO-SYNC is_hot_lead flag based on lead_category
-- ============================================================================

CREATE OR REPLACE FUNCTION sync_is_hot_lead()
RETURNS TRIGGER AS $$
BEGIN
  NEW.is_hot_lead = (NEW.lead_category = 'Hot');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_leads_sync_hot
  BEFORE INSERT OR UPDATE OF lead_category ON leads
  FOR EACH ROW
  EXECUTE FUNCTION sync_is_hot_lead();


-- ============================================================================
-- 6. AUTO-LOG on lead status change
-- ============================================================================

CREATE OR REPLACE FUNCTION log_lead_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    INSERT INTO activity_logs (lead_id, activity_type, description, performed_by)
    VALUES (
      NEW.id,
      'Status Updated',
      format('Status changed from %s to %s', OLD.status::TEXT, NEW.status::TEXT),
      COALESCE(NEW.assigned_admin, 'system')
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_leads_status_log
  AFTER UPDATE OF status ON leads
  FOR EACH ROW
  EXECUTE FUNCTION log_lead_status_change();


-- ============================================================================
-- 7. INDEXES — Performance optimization
-- ============================================================================

-- leads: high-frequency query columns
CREATE INDEX idx_leads_email          ON leads (email);
CREATE INDEX idx_leads_phone          ON leads (phone);
CREATE INDEX idx_leads_status         ON leads (status);
CREATE INDEX idx_leads_lead_score     ON leads (lead_score DESC);
CREATE INDEX idx_leads_category       ON leads (lead_category);
CREATE INDEX idx_leads_is_hot         ON leads (is_hot_lead) WHERE is_hot_lead = true;
CREATE INDEX idx_leads_source         ON leads (source);
CREATE INDEX idx_leads_created_at     ON leads (created_at DESC);
CREATE INDEX idx_leads_next_followup  ON leads (next_followup_at) WHERE next_followup_at IS NOT NULL;

-- follow_ups: lead lookup + scheduling
CREATE INDEX idx_followups_lead_id    ON follow_ups (lead_id);
CREATE INDEX idx_followups_status     ON follow_ups (status);
CREATE INDEX idx_followups_scheduled  ON follow_ups (scheduled_at);

-- ai_messages: lead lookup + channel filter
CREATE INDEX idx_ai_messages_lead_id  ON ai_messages (lead_id);
CREATE INDEX idx_ai_messages_channel  ON ai_messages (channel);

-- activity_logs: lead lookup + chronological scan
CREATE INDEX idx_activity_lead_id     ON activity_logs (lead_id);
CREATE INDEX idx_activity_created_at  ON activity_logs (created_at DESC);

-- enrollments: status filter
CREATE INDEX idx_enrollments_status   ON enrollments (enrollment_status);
CREATE INDEX idx_enrollments_payment  ON enrollments (payment_status);

-- notifications: unread filter
CREATE INDEX idx_notifications_unread ON notifications (is_read) WHERE is_read = false;

-- sync logs: chronological
CREATE INDEX idx_sync_started_at      ON google_sheet_sync_logs (sync_started_at DESC);


-- ============================================================================
-- 8. ROW LEVEL SECURITY (RLS)
-- ============================================================================
-- Strategy: Single-admin system. Authenticated users get full access.
--           Anonymous/public access is blocked on all tables.
-- ============================================================================

ALTER TABLE leads                  ENABLE ROW LEVEL SECURITY;
ALTER TABLE follow_ups             ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_messages            ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs          ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments            ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications          ENABLE ROW LEVEL SECURITY;
ALTER TABLE google_sheet_sync_logs ENABLE ROW LEVEL SECURITY;

-- Authenticated admin: full CRUD on all tables
CREATE POLICY "Authenticated users have full access to leads"
  ON leads FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users have full access to follow_ups"
  ON follow_ups FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users have full access to ai_messages"
  ON ai_messages FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users have full access to activity_logs"
  ON activity_logs FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users have full access to enrollments"
  ON enrollments FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users have full access to notifications"
  ON notifications FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users have full access to google_sheet_sync_logs"
  ON google_sheet_sync_logs FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');


-- ============================================================================
-- 9. VIEWS — Convenience read layers
-- ============================================================================

-- Dashboard KPI summary
CREATE OR REPLACE VIEW v_dashboard_kpis AS
SELECT
  COUNT(*)                                                     AS total_leads,
  COUNT(*) FILTER (WHERE lead_category = 'Hot')                AS hot_leads,
  COUNT(*) FILTER (WHERE status = 'Qualified')                 AS qualified_leads,
  COUNT(*) FILTER (WHERE status = 'Enrolled')                  AS enrolled_leads,
  ROUND(
    COUNT(*) FILTER (WHERE status = 'Enrolled')::NUMERIC
    / NULLIF(COUNT(*), 0) * 100, 2
  )                                                            AS conversion_rate
FROM leads;

-- Hot leads requiring immediate action
CREATE OR REPLACE VIEW v_priority_leads AS
SELECT
  l.id, l.full_name, l.email, l.phone, l.city,
  l.course_interest, l.lead_score, l.source,
  l.status, l.last_contacted_at, l.next_followup_at,
  l.notes, l.created_at
FROM leads l
WHERE l.is_hot_lead = true
  AND l.status NOT IN ('Enrolled', 'Rejected')
ORDER BY l.lead_score DESC;

-- Enrollment pipeline board
CREATE OR REPLACE VIEW v_enrollment_pipeline AS
SELECT
  l.id AS lead_id,
  l.full_name,
  l.course_interest,
  l.lead_score,
  l.lead_category,
  l.city,
  l.status,
  e.enrollment_status,
  e.payment_status,
  e.enrolled_course,
  e.admission_date
FROM leads l
LEFT JOIN enrollments e ON e.lead_id = l.id
WHERE l.status IN ('New', 'Interested', 'Qualified', 'Enrolled')
ORDER BY
  CASE l.status
    WHEN 'New'        THEN 1
    WHEN 'Interested' THEN 2
    WHEN 'Qualified'  THEN 3
    WHEN 'Enrolled'   THEN 4
  END;


-- ============================================================================
-- SCHEMA COMPLETE ✅
-- ============================================================================
