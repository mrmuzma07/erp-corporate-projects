
-- =============================================
-- 1. ENUMS
-- =============================================
CREATE TYPE public.app_role AS ENUM ('director', 'manager', 'member');
CREATE TYPE public.project_status AS ENUM ('planning', 'in_progress', 'on_hold', 'completed', 'cancelled');
CREATE TYPE public.report_type AS ENUM ('daily', 'weekly', 'monthly', 'quarterly');
CREATE TYPE public.report_status AS ENUM ('draft', 'submitted', 'approved', 'rejected');
CREATE TYPE public.issue_priority AS ENUM ('low', 'medium', 'high', 'critical');
CREATE TYPE public.issue_status AS ENUM ('open', 'in_progress', 'resolved', 'closed');
CREATE TYPE public.milestone_status AS ENUM ('pending', 'in_progress', 'completed', 'delayed');

-- =============================================
-- 2. TABLES
-- =============================================

-- profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  phone VARCHAR(20),
  department VARCHAR(100),
  position VARCHAR(100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- user_roles
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

-- projects
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(255),
  status project_status NOT NULL DEFAULT 'planning',
  progress INTEGER NOT NULL DEFAULT 0,
  budget DECIMAL(15,2) NOT NULL DEFAULT 0,
  spent_budget DECIMAL(15,2) NOT NULL DEFAULT 0,
  start_date DATE,
  due_date DATE,
  manager_id UUID REFERENCES auth.users(id),
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- project_members
CREATE TABLE public.project_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role VARCHAR(50) NOT NULL DEFAULT 'member',
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (project_id, user_id)
);

-- reports
CREATE TABLE public.reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  report_type report_type NOT NULL DEFAULT 'weekly',
  status report_status NOT NULL DEFAULT 'draft',
  submitted_by UUID REFERENCES auth.users(id),
  approved_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  submitted_at TIMESTAMPTZ,
  approved_at TIMESTAMPTZ
);

-- issues
CREATE TABLE public.issues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  priority issue_priority NOT NULL DEFAULT 'medium',
  status issue_status NOT NULL DEFAULT 'open',
  reported_by UUID REFERENCES auth.users(id),
  assigned_to UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  resolved_at TIMESTAMPTZ
);

-- milestones
CREATE TABLE public.milestones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  target_date DATE,
  completed_date DATE,
  status milestone_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- audit_logs
CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  action VARCHAR(50) NOT NULL,
  table_name VARCHAR(100) NOT NULL,
  record_id UUID,
  old_data JSONB,
  new_data JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 3. FUNCTIONS
-- =============================================

-- has_role
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- get_user_role
CREATE OR REPLACE FUNCTION public.get_user_role(_user_id uuid)
RETURNS app_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.user_roles
  WHERE user_id = _user_id
  LIMIT 1
$$;

-- handle_new_user trigger function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data ->> 'full_name', new.email)
  );
  INSERT INTO public.user_roles (user_id, role)
  VALUES (new.id, 'member');
  RETURN new;
END;
$$;

-- update_updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- =============================================
-- 4. TRIGGERS
-- =============================================

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =============================================
-- 5. INDEXES
-- =============================================

CREATE INDEX idx_profiles_department ON public.profiles(department);
CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_manager ON public.projects(manager_id);
CREATE INDEX idx_projects_due_date ON public.projects(due_date);
CREATE INDEX idx_project_members_user ON public.project_members(user_id);
CREATE INDEX idx_project_members_project ON public.project_members(project_id);
CREATE INDEX idx_reports_project ON public.reports(project_id);
CREATE INDEX idx_reports_status ON public.reports(status);
CREATE INDEX idx_reports_submitted_by ON public.reports(submitted_by);
CREATE INDEX idx_issues_project ON public.issues(project_id);
CREATE INDEX idx_issues_priority ON public.issues(priority);
CREATE INDEX idx_issues_status ON public.issues(status);
CREATE INDEX idx_issues_assigned_to ON public.issues(assigned_to);
CREATE INDEX idx_audit_logs_user ON public.audit_logs(user_id);
CREATE INDEX idx_audit_logs_table ON public.audit_logs(table_name);
CREATE INDEX idx_audit_logs_created_at ON public.audit_logs(created_at);

-- =============================================
-- 6. ENABLE RLS
-- =============================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- =============================================
-- 7. RLS POLICIES
-- =============================================

-- PROFILES
CREATE POLICY "Profiles are viewable by authenticated users"
  ON public.profiles FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE TO authenticated
  USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- USER_ROLES
CREATE POLICY "Users can view own role"
  ON public.user_roles FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Directors can view all roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'director'));

CREATE POLICY "Directors can insert roles"
  ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'director'));

CREATE POLICY "Directors can update roles"
  ON public.user_roles FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'director'))
  WITH CHECK (public.has_role(auth.uid(), 'director'));

CREATE POLICY "Directors can delete roles"
  ON public.user_roles FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'director'));

-- PROJECTS
CREATE POLICY "Directors can view all projects"
  ON public.projects FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'director'));

CREATE POLICY "Managers can view managed projects"
  ON public.projects FOR SELECT TO authenticated
  USING (manager_id = auth.uid());

CREATE POLICY "Members can view assigned projects"
  ON public.projects FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.project_members
    WHERE project_id = projects.id AND user_id = auth.uid()
  ));

CREATE POLICY "Directors and managers can create projects"
  ON public.projects FOR INSERT TO authenticated
  WITH CHECK (
    public.has_role(auth.uid(), 'director') OR
    public.has_role(auth.uid(), 'manager')
  );

CREATE POLICY "Project managers can update projects"
  ON public.projects FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'director') OR manager_id = auth.uid())
  WITH CHECK (public.has_role(auth.uid(), 'director') OR manager_id = auth.uid());

CREATE POLICY "Only directors can delete projects"
  ON public.projects FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'director'));

-- PROJECT_MEMBERS
CREATE POLICY "Project members viewable by project participants"
  ON public.project_members FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'director') OR
    EXISTS (
      SELECT 1 FROM public.project_members pm
      WHERE pm.project_id = project_members.project_id AND pm.user_id = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_members.project_id AND p.manager_id = auth.uid()
    )
  );

CREATE POLICY "Directors and managers can add project members"
  ON public.project_members FOR INSERT TO authenticated
  WITH CHECK (
    public.has_role(auth.uid(), 'director') OR
    public.has_role(auth.uid(), 'manager')
  );

CREATE POLICY "Directors and managers can remove project members"
  ON public.project_members FOR DELETE TO authenticated
  USING (
    public.has_role(auth.uid(), 'director') OR
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_members.project_id AND p.manager_id = auth.uid()
    )
  );

-- REPORTS
CREATE POLICY "Directors can view all reports"
  ON public.reports FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'director'));

CREATE POLICY "Users can view own reports"
  ON public.reports FOR SELECT TO authenticated
  USING (submitted_by = auth.uid());

CREATE POLICY "Managers can view project reports"
  ON public.reports FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.projects p
    WHERE p.id = reports.project_id AND p.manager_id = auth.uid()
  ));

CREATE POLICY "Directors and managers can create reports"
  ON public.reports FOR INSERT TO authenticated
  WITH CHECK (
    public.has_role(auth.uid(), 'director') OR
    public.has_role(auth.uid(), 'manager')
  );

CREATE POLICY "Report owners can update draft reports"
  ON public.reports FOR UPDATE TO authenticated
  USING (submitted_by = auth.uid() OR public.has_role(auth.uid(), 'director'))
  WITH CHECK (submitted_by = auth.uid() OR public.has_role(auth.uid(), 'director'));

-- ISSUES
CREATE POLICY "Directors can view all issues"
  ON public.issues FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'director'));

CREATE POLICY "Managers can view all issues"
  ON public.issues FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'manager'));

CREATE POLICY "Members can view assigned issues"
  ON public.issues FOR SELECT TO authenticated
  USING (assigned_to = auth.uid() OR reported_by = auth.uid());

CREATE POLICY "Authenticated users can create issues"
  ON public.issues FOR INSERT TO authenticated
  WITH CHECK (true);

CREATE POLICY "Issue participants can update issues"
  ON public.issues FOR UPDATE TO authenticated
  USING (
    public.has_role(auth.uid(), 'director') OR
    public.has_role(auth.uid(), 'manager') OR
    assigned_to = auth.uid()
  )
  WITH CHECK (
    public.has_role(auth.uid(), 'director') OR
    public.has_role(auth.uid(), 'manager') OR
    assigned_to = auth.uid()
  );

CREATE POLICY "Directors and issue owners can delete issues"
  ON public.issues FOR DELETE TO authenticated
  USING (
    public.has_role(auth.uid(), 'director') OR
    reported_by = auth.uid()
  );

-- MILESTONES
CREATE POLICY "Milestone viewable by project participants"
  ON public.milestones FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'director') OR
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = milestones.project_id AND p.manager_id = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM public.project_members pm
      WHERE pm.project_id = milestones.project_id AND pm.user_id = auth.uid()
    )
  );

CREATE POLICY "Directors and managers can create milestones"
  ON public.milestones FOR INSERT TO authenticated
  WITH CHECK (
    public.has_role(auth.uid(), 'director') OR
    public.has_role(auth.uid(), 'manager')
  );

CREATE POLICY "Directors and project managers can update milestones"
  ON public.milestones FOR UPDATE TO authenticated
  USING (
    public.has_role(auth.uid(), 'director') OR
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = milestones.project_id AND p.manager_id = auth.uid()
    )
  )
  WITH CHECK (
    public.has_role(auth.uid(), 'director') OR
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = milestones.project_id AND p.manager_id = auth.uid()
    )
  );

CREATE POLICY "Only directors can delete milestones"
  ON public.milestones FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'director'));

-- AUDIT_LOGS
CREATE POLICY "Directors can view all audit logs"
  ON public.audit_logs FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'director'));

CREATE POLICY "Authenticated users can insert audit logs"
  ON public.audit_logs FOR INSERT TO authenticated
  WITH CHECK (true);

-- =============================================
-- 8. ENABLE REALTIME
-- =============================================

ALTER PUBLICATION supabase_realtime ADD TABLE public.projects;
ALTER PUBLICATION supabase_realtime ADD TABLE public.issues;
ALTER PUBLICATION supabase_realtime ADD TABLE public.reports;
