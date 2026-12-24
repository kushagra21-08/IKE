-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.users (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  username text NOT NULL UNIQUE,
  name text NOT NULL,
  subsystem text,
  clearance_level integer NOT NULL DEFAULT 1,
  email text NOT NULL UNIQUE,
  auth_id uuid UNIQUE,
  CONSTRAINT users_pkey PRIMARY KEY (id)
);
CREATE TABLE public.key_holder (
  id integer NOT NULL DEFAULT 1,
  held_by uuid,
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT key_holder_pkey PRIMARY KEY (id),
  CONSTRAINT key_holder_held_by_fkey FOREIGN KEY (held_by) REFERENCES public.users(id)
);
CREATE TABLE public.key_history (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  action text NOT NULL,
  performed_by uuid,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT key_history_pkey PRIMARY KEY (id),
  CONSTRAINT key_history_performed_by_fkey FOREIGN KEY (performed_by) REFERENCES public.users(id)
);
CREATE TABLE public.subsystems (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  lead_user_id uuid,
  current_task text,
  is_blocked boolean DEFAULT false,
  blocked_reason text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT subsystems_pkey PRIMARY KEY (id),
  CONSTRAINT subsystems_lead_user_id_fkey FOREIGN KEY (lead_user_id) REFERENCES public.users(id)
);
CREATE TABLE public.inventory (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  qty integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'in_stock'::text,
  list text NOT NULL DEFAULT 'we_have'::text,
  urgency text,
  department_id uuid,
  storage_location text,
  condition text DEFAULT 'good'::text CHECK (condition = ANY (ARRAY['good'::text, 'fair'::text, 'poor'::text, 'unusable'::text])),
  purchase_date date,
  transaction_id uuid,
  remarks text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT inventory_pkey PRIMARY KEY (id),
  CONSTRAINT inventory_department_id_fkey FOREIGN KEY (department_id) REFERENCES public.departments(id),
  CONSTRAINT inventory_transaction_id_fkey FOREIGN KEY (transaction_id) REFERENCES public.transactions(id)
);
CREATE TABLE public.inventory_pending (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  qty integer NOT NULL DEFAULT 0,
  priority text NOT NULL DEFAULT 'medium'::text,
  submitted_by uuid,
  submitted_at timestamp with time zone DEFAULT now(),
  department_id uuid,
  item_url text,
  estimated_cost numeric,
  approved_status text NOT NULL DEFAULT 'pending'::text CHECK (approved_status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text])),
  approved_by uuid,
  approved_at timestamp with time zone,
  ordered boolean NOT NULL DEFAULT false,
  ordered_at timestamp with time zone,
  received boolean NOT NULL DEFAULT false,
  received_at timestamp with time zone,
  transaction_id uuid,
  invoice_url text,
  gst_bill_url text,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_by uuid,
  CONSTRAINT inventory_pending_pkey PRIMARY KEY (id),
  CONSTRAINT inventory_pending_submitted_by_fkey FOREIGN KEY (submitted_by) REFERENCES public.users(id),
  CONSTRAINT inventory_pending_department_id_fkey FOREIGN KEY (department_id) REFERENCES public.departments(id),
  CONSTRAINT inventory_pending_approved_by_fkey FOREIGN KEY (approved_by) REFERENCES public.users(id),
  CONSTRAINT inventory_pending_transaction_id_fkey FOREIGN KEY (transaction_id) REFERENCES public.transactions(id),
  CONSTRAINT inventory_pending_updated_by_fkey FOREIGN KEY (updated_by) REFERENCES public.users(id)
);
CREATE TABLE public.tasks (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid,
  title text NOT NULL,
  status text NOT NULL DEFAULT 'in_progress'::text,
  affected_subsystems ARRAY DEFAULT '{}'::text[],
  notes text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT tasks_pkey PRIMARY KEY (id),
  CONSTRAINT tasks_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.sponsor_leads (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  submitted_by uuid,
  company_name text NOT NULL,
  category text NOT NULL CHECK (category = ANY (ARRAY['Sponsor'::text, 'Vendor'::text])),
  contact_name text,
  contact_info text,
  notes text,
  contacted boolean NOT NULL DEFAULT false,
  contact_method text DEFAULT 'email'::text CHECK (contact_method = ANY (ARRAY['email'::text, 'whatsapp'::text, 'linkedin'::text])),
  phone text,
  is_alumni boolean NOT NULL DEFAULT false,
  first_contact_date date,
  last_followup_date date,
  next_followup_date date,
  meeting_scheduled boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'researching'::text CHECK (status = ANY (ARRAY['researching'::text, 'contacted'::text, 'followup'::text, 'meeting_scheduled'::text, 'proposal_sent'::text, 'negotiation'::text, 'won'::text, 'lost'::text])),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_by uuid,
  poc_user_id uuid,
  CONSTRAINT sponsor_leads_pkey PRIMARY KEY (id),
  CONSTRAINT sponsor_leads_submitted_by_fkey FOREIGN KEY (submitted_by) REFERENCES public.users(id),
  CONSTRAINT sponsor_leads_updated_by_fkey FOREIGN KEY (updated_by) REFERENCES public.users(id),
  CONSTRAINT sponsor_leads_poc_user_id_fkey FOREIGN KEY (poc_user_id) REFERENCES public.users(id)
);
CREATE TABLE public.roles (
  id text NOT NULL,
  label text NOT NULL,
  description text,
  sort_order integer NOT NULL DEFAULT 0,
  CONSTRAINT roles_pkey PRIMARY KEY (id)
);
CREATE TABLE public.user_roles (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role_id text NOT NULL,
  assigned_at timestamp with time zone NOT NULL DEFAULT now(),
  assigned_by uuid,
  CONSTRAINT user_roles_pkey PRIMARY KEY (id),
  CONSTRAINT user_roles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id),
  CONSTRAINT user_roles_role_id_fkey FOREIGN KEY (role_id) REFERENCES public.roles(id),
  CONSTRAINT user_roles_assigned_by_fkey FOREIGN KEY (assigned_by) REFERENCES public.users(id)
);
CREATE TABLE public.settings (
  id text NOT NULL DEFAULT 'singleton'::text CHECK (id = 'singleton'::text),
  opening_bank numeric NOT NULL DEFAULT 0,
  opening_dean numeric NOT NULL DEFAULT 0,
  opening_bitsaa numeric NOT NULL DEFAULT 0,
  financial_year text NOT NULL DEFAULT '2025-26'::text,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_by uuid,
  CONSTRAINT settings_pkey PRIMARY KEY (id),
  CONSTRAINT settings_updated_by_fkey FOREIGN KEY (updated_by) REFERENCES public.users(id)
);
CREATE TABLE public.categories (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  type text NOT NULL DEFAULT 'finance'::text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT categories_pkey PRIMARY KEY (id)
);
CREATE TABLE public.departments (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT departments_pkey PRIMARY KEY (id)
);
CREATE TABLE public.notification_rules (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  event_type text NOT NULL,
  role_id text,
  threshold integer,
  enabled boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT notification_rules_pkey PRIMARY KEY (id),
  CONSTRAINT notification_rules_role_id_fkey FOREIGN KEY (role_id) REFERENCES public.roles(id)
);
CREATE TABLE public.transactions (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  date date NOT NULL,
  account text NOT NULL CHECK (account = ANY (ARRAY['bank'::text, 'dean'::text, 'bitsaa'::text])),
  type text NOT NULL CHECK (type = ANY (ARRAY['income'::text, 'expense'::text])),
  amount numeric NOT NULL CHECK (amount > 0::numeric),
  department_id uuid,
  category_id uuid,
  description text NOT NULL,
  vendor_source text,
  payment_method text,
  invoice_url text,
  gst_bill_url text,
  invoice_attached boolean NOT NULL DEFAULT false,
  gst_bill_available boolean NOT NULL DEFAULT false,
  is_reimbursable boolean NOT NULL DEFAULT false,
  remarks text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  created_by uuid,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_by uuid,
  CONSTRAINT transactions_pkey PRIMARY KEY (id),
  CONSTRAINT transactions_department_id_fkey FOREIGN KEY (department_id) REFERENCES public.departments(id),
  CONSTRAINT transactions_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.categories(id),
  CONSTRAINT transactions_created_by_fkey FOREIGN KEY (created_by) REFERENCES public.users(id),
  CONSTRAINT transactions_updated_by_fkey FOREIGN KEY (updated_by) REFERENCES public.users(id)
);
CREATE TABLE public.reimbursements (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  transaction_id uuid NOT NULL,
  date date NOT NULL,
  vendor text,
  description text NOT NULL,
  amount numeric NOT NULL,
  invoice_url text,
  gst_bill_url text,
  invoice_uploaded boolean NOT NULL DEFAULT false,
  gst_uploaded boolean NOT NULL DEFAULT false,
  submitted_to_dean boolean NOT NULL DEFAULT false,
  submission_date date,
  status text NOT NULL DEFAULT 'pending_submission'::text CHECK (status = ANY (ARRAY['pending_submission'::text, 'submitted'::text, 'under_review'::text, 'approved'::text, 'reimbursed'::text, 'rejected'::text])),
  reimbursement_date date,
  remarks text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_by uuid,
  CONSTRAINT reimbursements_pkey PRIMARY KEY (id),
  CONSTRAINT reimbursements_transaction_id_fkey FOREIGN KEY (transaction_id) REFERENCES public.transactions(id),
  CONSTRAINT reimbursements_updated_by_fkey FOREIGN KEY (updated_by) REFERENCES public.users(id)
);
CREATE TABLE public.active_sponsors (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  sponsor_lead_id uuid,
  name text NOT NULL,
  sponsorship_type text NOT NULL DEFAULT 'cash'::text CHECK (sponsorship_type = ANY (ARRAY['cash'::text, 'in_kind'::text, 'both'::text])),
  cash_value numeric NOT NULL DEFAULT 0,
  in_kind_items text,
  in_kind_estimated_value numeric NOT NULL DEFAULT 0,
  total_value numeric DEFAULT (cash_value + in_kind_estimated_value),
  deliverables_promised text,
  mou_url text,
  invoice_url text,
  date_received date,
  remarks text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT active_sponsors_pkey PRIMARY KEY (id),
  CONSTRAINT active_sponsors_sponsor_lead_id_fkey FOREIGN KEY (sponsor_lead_id) REFERENCES public.sponsor_leads(id)
);
CREATE TABLE public.fest_expenses (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  fest_name text NOT NULL,
  date date NOT NULL,
  description text NOT NULL,
  department_id uuid,
  amount numeric NOT NULL,
  transaction_id uuid,
  invoice_url text,
  gst_bill_url text,
  remarks text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  created_by uuid,
  CONSTRAINT fest_expenses_pkey PRIMARY KEY (id),
  CONSTRAINT fest_expenses_department_id_fkey FOREIGN KEY (department_id) REFERENCES public.departments(id),
  CONSTRAINT fest_expenses_transaction_id_fkey FOREIGN KEY (transaction_id) REFERENCES public.transactions(id),
  CONSTRAINT fest_expenses_created_by_fkey FOREIGN KEY (created_by) REFERENCES public.users(id)
);
CREATE TABLE public.documents (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL CHECK (type = ANY (ARRAY['invoice'::text, 'gst_bill'::text, 'mou'::text, 'proposal'::text, 'research_paper'::text, 'meeting_minutes'::text, 'fb_submission'::text, 'template'::text, 'other'::text])),
  related_module text,
  related_id uuid,
  drive_url text NOT NULL,
  upload_date date NOT NULL DEFAULT (now())::date,
  uploaded_by uuid,
  remarks text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT documents_pkey PRIMARY KEY (id),
  CONSTRAINT documents_uploaded_by_fkey FOREIGN KEY (uploaded_by) REFERENCES public.users(id)
);
CREATE TABLE public.submissions (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  document_id uuid,
  submitted_to text NOT NULL,
  submitted_by uuid,
  submission_date date,
  deadline date,
  status text NOT NULL DEFAULT 'draft'::text CHECK (status = ANY (ARRAY['draft'::text, 'submitted'::text, 'under_review'::text, 'revision_requested'::text, 'approved'::text, 'rejected'::text])),
  reviewer_feedback text,
  revision_notes text,
  final_url text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_by uuid,
  CONSTRAINT submissions_pkey PRIMARY KEY (id),
  CONSTRAINT submissions_document_id_fkey FOREIGN KEY (document_id) REFERENCES public.documents(id),
  CONSTRAINT submissions_submitted_by_fkey FOREIGN KEY (submitted_by) REFERENCES public.users(id),
  CONSTRAINT submissions_updated_by_fkey FOREIGN KEY (updated_by) REFERENCES public.users(id)
);
CREATE TABLE public.meetings (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  title text NOT NULL,
  date date NOT NULL,
  time time without time zone,
  organization text,
  purpose text,
  outcome text,
  meeting_minutes text,
  sponsor_lead_id uuid,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  created_by uuid,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT meetings_pkey PRIMARY KEY (id),
  CONSTRAINT meetings_sponsor_lead_id_fkey FOREIGN KEY (sponsor_lead_id) REFERENCES public.sponsor_leads(id),
  CONSTRAINT meetings_created_by_fkey FOREIGN KEY (created_by) REFERENCES public.users(id)
);
CREATE TABLE public.meeting_participants (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  meeting_id uuid NOT NULL,
  user_id uuid,
  name text,
  CONSTRAINT meeting_participants_pkey PRIMARY KEY (id),
  CONSTRAINT meeting_participants_meeting_id_fkey FOREIGN KEY (meeting_id) REFERENCES public.meetings(id),
  CONSTRAINT meeting_participants_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.meeting_documents (
  meeting_id uuid NOT NULL,
  document_id uuid NOT NULL,
  CONSTRAINT meeting_documents_pkey PRIMARY KEY (meeting_id, document_id),
  CONSTRAINT meeting_documents_meeting_id_fkey FOREIGN KEY (meeting_id) REFERENCES public.meetings(id),
  CONSTRAINT meeting_documents_document_id_fkey FOREIGN KEY (document_id) REFERENCES public.documents(id)
);
CREATE TABLE public.notifications (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  role_id text,
  user_id uuid,
  type text NOT NULL,
  title text NOT NULL,
  body text,
  related_module text,
  related_id uuid,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT notifications_pkey PRIMARY KEY (id),
  CONSTRAINT notifications_role_id_fkey FOREIGN KEY (role_id) REFERENCES public.roles(id),
  CONSTRAINT notifications_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.push_tokens (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  token text NOT NULL UNIQUE,
  platform text NOT NULL DEFAULT 'android'::text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT push_tokens_pkey PRIMARY KEY (id),
  CONSTRAINT push_tokens_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);
CREATE TABLE public.web_push_tokens (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  endpoint text NOT NULL UNIQUE,
  p256dh text NOT NULL,
  auth text NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT web_push_tokens_pkey PRIMARY KEY (id),
  CONSTRAINT web_push_tokens_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id)
);