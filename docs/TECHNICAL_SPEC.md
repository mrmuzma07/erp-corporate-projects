# ProReport - Technical Specification Document

**Version:** 1.0  
**Last Updated:** 2026-01-15  
**Status:** Draft  

---

## Table of Contents

1. [Overview](#1-overview)
2. [System Architecture](#2-system-architecture)
3. [Database Design](#3-database-design)
4. [Authentication & Authorization](#4-authentication--authorization)
5. [API Specification](#5-api-specification)
6. [Frontend Architecture](#6-frontend-architecture)
7. [Security Specifications](#7-security-specifications)
8. [Performance Requirements](#8-performance-requirements)
9. [Error Handling](#9-error-handling)
10. [Testing Strategy](#10-testing-strategy)
11. [Deployment & DevOps](#11-deployment--devops)
12. [Appendix](#12-appendix)

---

## 1. Overview

### 1.1 Purpose
Dokumen ini menjelaskan spesifikasi teknis lengkap untuk ProReport, sebuah executive dashboard untuk manajemen proyek dan pelaporan. Dokumen ini ditujukan untuk tim pengembang, DevOps, dan QA.

### 1.2 Scope
- Frontend application menggunakan React + TypeScript
- Backend menggunakan Lovable Cloud (Supabase)
- Real-time capabilities untuk notifikasi dan update
- Role-Based Access Control (RBAC)

### 1.3 Technical Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Frontend Framework | React | 18.3.x |
| Build Tool | Vite | 5.x |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 3.x |
| UI Components | shadcn/ui | Latest |
| State Management | TanStack Query | 5.x |
| Routing | React Router | 6.x |
| Animation | Framer Motion | 12.x |
| Charts | Recharts | 2.x |
| Backend | Lovable Cloud (Supabase) | - |
| Database | PostgreSQL | 15.x |
| Authentication | Supabase Auth | - |

---

## 2. System Architecture

### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │
│  │   Browser   │  │   Mobile    │  │   Tablet    │              │
│  │   (React)   │  │   Browser   │  │   Browser   │              │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘              │
└─────────┼────────────────┼────────────────┼─────────────────────┘
          │                │                │
          └────────────────┼────────────────┘
                           │ HTTPS
┌──────────────────────────┼──────────────────────────────────────┐
│                    API GATEWAY LAYER                             │
│  ┌───────────────────────┴───────────────────────┐              │
│  │              Lovable Cloud Gateway             │              │
│  │         (Authentication, Rate Limiting)        │              │
│  └───────────────────────┬───────────────────────┘              │
└──────────────────────────┼──────────────────────────────────────┘
                           │
┌──────────────────────────┼──────────────────────────────────────┐
│                    SERVICE LAYER                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  Auth Service│  │ REST API    │  │  Realtime    │          │
│  │  (Supabase)  │  │ (PostgREST) │  │  (WebSocket) │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                 │                   │
│  ┌──────┴─────────────────┴─────────────────┴───────┐          │
│  │              Edge Functions (Deno)                │          │
│  │        (Business Logic, External APIs)            │          │
│  └───────────────────────┬───────────────────────────┘          │
└──────────────────────────┼──────────────────────────────────────┘
                           │
┌──────────────────────────┼──────────────────────────────────────┐
│                    DATA LAYER                                    │
│  ┌───────────────────────┴───────────────────────┐              │
│  │              PostgreSQL Database               │              │
│  │     (Tables, Views, Functions, Triggers)       │              │
│  └───────────────────────┬───────────────────────┘              │
│                          │                                       │
│  ┌───────────────────────┴───────────────────────┐              │
│  │              Storage (Supabase)                │              │
│  │         (Files, Images, Documents)             │              │
│  └───────────────────────────────────────────────┘              │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Component Architecture

```
src/
├── components/
│   ├── ui/                    # shadcn/ui base components
│   ├── layout/                # Layout components
│   │   ├── DashboardLayout.tsx
│   │   ├── DashboardHeader.tsx
│   │   └── DashboardSidebar.tsx
│   ├── dashboard/             # Dashboard-specific components
│   │   ├── KPICard.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── CriticalIssueCard.tsx
│   │   └── PendingReportCard.tsx
│   ├── charts/                # Chart components
│   │   ├── BudgetChart.tsx
│   │   └── ProgressChart.tsx
│   ├── project-detail/        # Project detail components
│   │   ├── ProjectOverview.tsx
│   │   ├── ProjectTimeline.tsx
│   │   ├── ProjectPhotos.tsx
│   │   └── ProjectReportHistory.tsx
│   ├── team/                  # Team management components
│   │   ├── TeamMemberCard.tsx
│   │   ├── TeamMemberTable.tsx
│   │   ├── AddMemberDialog.tsx
│   │   └── AssignProjectDialog.tsx
│   └── auth/                  # Authentication components (TBD)
│       ├── LoginForm.tsx
│       ├── ProtectedRoute.tsx
│       └── AuthProvider.tsx
├── pages/
│   ├── Index.tsx              # Dashboard home
│   ├── Projects.tsx           # Projects listing
│   ├── ProjectDetail.tsx      # Project details
│   ├── Reports.tsx            # Reports management
│   ├── Issues.tsx             # Issues tracking
│   ├── Team.tsx               # Team management
│   ├── Analytics.tsx          # Analytics dashboard
│   ├── AuditLog.tsx           # Audit log
│   └── NotFound.tsx           # 404 page
├── hooks/
│   ├── use-mobile.tsx
│   ├── use-toast.ts
│   └── use-auth.ts            # Authentication hook (TBD)
├── lib/
│   └── utils.ts
└── integrations/
    └── supabase/
        ├── client.ts          # Supabase client
        └── types.ts           # Generated types
```

### 2.3 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      React Component                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                    useQuery Hook                      │   │
│  │         (TanStack Query for caching & sync)          │   │
│  └─────────────────────────┬───────────────────────────┘   │
└────────────────────────────┼────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    Supabase Client                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │   .from('table').select()  |  .rpc('function')      │   │
│  │   .insert() | .update() | .delete()                  │   │
│  └─────────────────────────┬───────────────────────────┘   │
└────────────────────────────┼────────────────────────────────┘
                             │ HTTPS/WSS
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    Lovable Cloud                             │
│  ┌──────────────────┐  ┌─────────────────────────────┐     │
│  │   PostgREST      │  │      RLS Policies           │     │
│  │   (REST API)     │◄─┤  (Row Level Security)       │     │
│  └────────┬─────────┘  └─────────────────────────────┘     │
│           │                                                  │
│           ▼                                                  │
│  ┌──────────────────────────────────────────────────┐      │
│  │              PostgreSQL Database                  │      │
│  └──────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Database Design

### 3.1 Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│   auth.users    │       │    profiles     │       │   user_roles    │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │◄──────│ id (PK, FK)     │       │ id (PK)         │
│ email           │       │ full_name       │       │ user_id (FK)────┼──┐
│ created_at      │       │ avatar_url      │       │ role (enum)     │  │
└─────────────────┘       │ phone           │       │ created_at      │  │
                          │ department      │       └─────────────────┘  │
                          │ position        │                            │
                          │ created_at      │◄───────────────────────────┘
                          └────────┬────────┘
                                   │
           ┌───────────────────────┼───────────────────────┐
           │                       │                       │
           ▼                       ▼                       ▼
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│    projects     │       │ project_members │       │     issues      │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │◄──────│ project_id (FK) │       │ id (PK)         │
│ name            │       │ user_id (FK)────┼───────│ project_id (FK)─┼──┐
│ description     │       │ role            │       │ title           │  │
│ location        │       │ assigned_at     │       │ description     │  │
│ status          │       └─────────────────┘       │ priority        │  │
│ progress        │                                 │ status          │  │
│ budget          │       ┌─────────────────┐       │ reported_by (FK)│  │
│ spent_budget    │       │     reports     │       │ assigned_to (FK)│  │
│ start_date      │       ├─────────────────┤       │ created_at      │  │
│ due_date        │       │ id (PK)         │       │ resolved_at     │  │
│ manager_id (FK) │       │ project_id (FK)─┼───────└─────────────────┘  │
│ created_by (FK) │       │ title           │                            │
│ created_at      │       │ content         │◄───────────────────────────┘
│ updated_at      │       │ status          │
└────────┬────────┘       │ submitted_by(FK)│
         │                │ approved_by (FK)│
         │                │ created_at      │
         │                │ approved_at     │
         │                └─────────────────┘
         │
         ▼
┌─────────────────┐       ┌─────────────────┐
│   milestones    │       │   audit_logs    │
├─────────────────┤       ├─────────────────┤
│ id (PK)         │       │ id (PK)         │
│ project_id (FK) │       │ user_id (FK)    │
│ name            │       │ action          │
│ description     │       │ table_name      │
│ target_date     │       │ record_id       │
│ completed_date  │       │ old_data        │
│ status          │       │ new_data        │
│ created_at      │       │ ip_address      │
└─────────────────┘       │ created_at      │
                          └─────────────────┘
```

### 3.2 Table Specifications

#### 3.2.1 profiles

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, FK → auth.users.id | User ID dari auth |
| full_name | VARCHAR(255) | NOT NULL | Nama lengkap |
| avatar_url | TEXT | NULLABLE | URL foto profil |
| phone | VARCHAR(20) | NULLABLE | Nomor telepon |
| department | VARCHAR(100) | NULLABLE | Departemen |
| position | VARCHAR(100) | NULLABLE | Jabatan |
| created_at | TIMESTAMPTZ | DEFAULT now() | Waktu dibuat |
| updated_at | TIMESTAMPTZ | DEFAULT now() | Waktu diupdate |

#### 3.2.2 user_roles

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Primary key |
| user_id | UUID | FK → auth.users.id, NOT NULL | User ID |
| role | app_role | NOT NULL | Role enum |
| created_at | TIMESTAMPTZ | DEFAULT now() | Waktu dibuat |

**Enum: app_role**
```sql
CREATE TYPE public.app_role AS ENUM ('director', 'manager', 'member');
```

#### 3.2.3 projects

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Primary key |
| name | VARCHAR(255) | NOT NULL | Nama proyek |
| description | TEXT | NULLABLE | Deskripsi |
| location | VARCHAR(255) | NULLABLE | Lokasi proyek |
| status | project_status | DEFAULT 'planning' | Status proyek |
| progress | INTEGER | DEFAULT 0, CHECK (0-100) | Persentase progress |
| budget | DECIMAL(15,2) | DEFAULT 0 | Total budget |
| spent_budget | DECIMAL(15,2) | DEFAULT 0 | Budget terpakai |
| start_date | DATE | NULLABLE | Tanggal mulai |
| due_date | DATE | NULLABLE | Tanggal target selesai |
| manager_id | UUID | FK → auth.users.id | Project Manager |
| created_by | UUID | FK → auth.users.id | Pembuat proyek |
| created_at | TIMESTAMPTZ | DEFAULT now() | Waktu dibuat |
| updated_at | TIMESTAMPTZ | DEFAULT now() | Waktu diupdate |

**Enum: project_status**
```sql
CREATE TYPE public.project_status AS ENUM (
  'planning', 'in_progress', 'on_hold', 'completed', 'cancelled'
);
```

#### 3.2.4 project_members

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Primary key |
| project_id | UUID | FK → projects.id, NOT NULL | Project ID |
| user_id | UUID | FK → auth.users.id, NOT NULL | User ID |
| role | VARCHAR(50) | DEFAULT 'member' | Role dalam proyek |
| assigned_at | TIMESTAMPTZ | DEFAULT now() | Waktu ditugaskan |

**Unique Constraint:** (project_id, user_id)

#### 3.2.5 reports

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Primary key |
| project_id | UUID | FK → projects.id, NOT NULL | Project ID |
| title | VARCHAR(255) | NOT NULL | Judul laporan |
| content | TEXT | NULLABLE | Isi laporan |
| report_type | report_type | DEFAULT 'weekly' | Tipe laporan |
| status | report_status | DEFAULT 'draft' | Status laporan |
| submitted_by | UUID | FK → auth.users.id | Yang submit |
| approved_by | UUID | FK → auth.users.id, NULLABLE | Yang approve |
| created_at | TIMESTAMPTZ | DEFAULT now() | Waktu dibuat |
| submitted_at | TIMESTAMPTZ | NULLABLE | Waktu submit |
| approved_at | TIMESTAMPTZ | NULLABLE | Waktu approve |

**Enum: report_type**
```sql
CREATE TYPE public.report_type AS ENUM ('daily', 'weekly', 'monthly', 'quarterly');
```

**Enum: report_status**
```sql
CREATE TYPE public.report_status AS ENUM ('draft', 'submitted', 'approved', 'rejected');
```

#### 3.2.6 issues

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Primary key |
| project_id | UUID | FK → projects.id, NOT NULL | Project ID |
| title | VARCHAR(255) | NOT NULL | Judul isu |
| description | TEXT | NULLABLE | Deskripsi isu |
| priority | issue_priority | DEFAULT 'medium' | Prioritas |
| status | issue_status | DEFAULT 'open' | Status isu |
| reported_by | UUID | FK → auth.users.id | Yang melaporkan |
| assigned_to | UUID | FK → auth.users.id, NULLABLE | Yang ditugaskan |
| created_at | TIMESTAMPTZ | DEFAULT now() | Waktu dibuat |
| resolved_at | TIMESTAMPTZ | NULLABLE | Waktu resolved |

**Enum: issue_priority**
```sql
CREATE TYPE public.issue_priority AS ENUM ('low', 'medium', 'high', 'critical');
```

**Enum: issue_status**
```sql
CREATE TYPE public.issue_status AS ENUM ('open', 'in_progress', 'resolved', 'closed');
```

#### 3.2.7 milestones

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Primary key |
| project_id | UUID | FK → projects.id, NOT NULL | Project ID |
| name | VARCHAR(255) | NOT NULL | Nama milestone |
| description | TEXT | NULLABLE | Deskripsi |
| target_date | DATE | NULLABLE | Target tanggal |
| completed_date | DATE | NULLABLE | Tanggal selesai |
| status | milestone_status | DEFAULT 'pending' | Status |
| created_at | TIMESTAMPTZ | DEFAULT now() | Waktu dibuat |

**Enum: milestone_status**
```sql
CREATE TYPE public.milestone_status AS ENUM ('pending', 'in_progress', 'completed', 'delayed');
```

#### 3.2.8 audit_logs

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Primary key |
| user_id | UUID | FK → auth.users.id, NULLABLE | User yang melakukan aksi |
| action | VARCHAR(50) | NOT NULL | Tipe aksi (INSERT, UPDATE, DELETE) |
| table_name | VARCHAR(100) | NOT NULL | Nama tabel |
| record_id | UUID | NULLABLE | ID record yang diubah |
| old_data | JSONB | NULLABLE | Data sebelum perubahan |
| new_data | JSONB | NULLABLE | Data setelah perubahan |
| ip_address | INET | NULLABLE | IP address |
| user_agent | TEXT | NULLABLE | User agent |
| created_at | TIMESTAMPTZ | DEFAULT now() | Waktu aksi |

### 3.3 Database Functions

#### 3.3.1 has_role Function
```sql
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;
```

#### 3.3.2 get_user_role Function
```sql
CREATE OR REPLACE FUNCTION public.get_user_role(_user_id uuid)
RETURNS app_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role
  FROM public.user_roles
  WHERE user_id = _user_id
  LIMIT 1
$$;
```

#### 3.3.3 handle_new_user Trigger Function
```sql
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data ->> 'full_name', new.email)
  );
  
  -- Default role is 'member'
  INSERT INTO public.user_roles (user_id, role)
  VALUES (new.id, 'member');
  
  RETURN new;
END;
$$;
```

#### 3.3.4 update_updated_at Trigger Function
```sql
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
```

### 3.4 Database Triggers

```sql
-- Trigger untuk membuat profile saat user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger untuk update updated_at pada profiles
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Trigger untuk update updated_at pada projects
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
```

### 3.5 Indexes

```sql
-- Profiles
CREATE INDEX idx_profiles_department ON public.profiles(department);

-- Projects
CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_manager ON public.projects(manager_id);
CREATE INDEX idx_projects_due_date ON public.projects(due_date);

-- Project Members
CREATE INDEX idx_project_members_user ON public.project_members(user_id);
CREATE INDEX idx_project_members_project ON public.project_members(project_id);

-- Reports
CREATE INDEX idx_reports_project ON public.reports(project_id);
CREATE INDEX idx_reports_status ON public.reports(status);
CREATE INDEX idx_reports_submitted_by ON public.reports(submitted_by);

-- Issues
CREATE INDEX idx_issues_project ON public.issues(project_id);
CREATE INDEX idx_issues_priority ON public.issues(priority);
CREATE INDEX idx_issues_status ON public.issues(status);
CREATE INDEX idx_issues_assigned_to ON public.issues(assigned_to);

-- Audit Logs
CREATE INDEX idx_audit_logs_user ON public.audit_logs(user_id);
CREATE INDEX idx_audit_logs_table ON public.audit_logs(table_name);
CREATE INDEX idx_audit_logs_created_at ON public.audit_logs(created_at);
```

---

## 4. Authentication & Authorization

### 4.1 Authentication Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   User      │     │   Frontend  │     │   Backend   │
│             │     │   (React)   │     │   (Supabase)│
└──────┬──────┘     └──────┬──────┘     └──────┬──────┘
       │                   │                   │
       │  1. Enter Email   │                   │
       │   & Password      │                   │
       │──────────────────►│                   │
       │                   │                   │
       │                   │ 2. signInWith     │
       │                   │    Password()     │
       │                   │──────────────────►│
       │                   │                   │
       │                   │                   │ 3. Validate
       │                   │                   │    credentials
       │                   │                   │
       │                   │ 4. Return JWT     │
       │                   │◄──────────────────│
       │                   │                   │
       │                   │ 5. Store session  │
       │                   │    in memory      │
       │                   │                   │
       │  6. Redirect to   │                   │
       │     Dashboard     │                   │
       │◄──────────────────│                   │
       │                   │                   │
```

### 4.2 Authorization Matrix

| Resource | Director | Manager | Member |
|----------|----------|---------|--------|
| **Dashboard** |
| View KPIs | ✓ | ✓ | ✗ |
| View All Projects | ✓ | ✓ (assigned) | ✗ |
| **Projects** |
| Create | ✓ | ✓ | ✗ |
| Read All | ✓ | ✗ | ✗ |
| Read Assigned | ✓ | ✓ | ✓ |
| Update | ✓ | ✓ (own) | ✗ |
| Delete | ✓ | ✗ | ✗ |
| **Reports** |
| Create | ✓ | ✓ | ✗ |
| Read All | ✓ | ✗ | ✗ |
| Read Own | ✓ | ✓ | ✗ |
| Approve | ✓ | ✗ | ✗ |
| Reject | ✓ | ✗ | ✗ |
| **Issues** |
| Create | ✓ | ✓ | ✓ |
| Read All | ✓ | ✓ | ✗ |
| Read Assigned | ✓ | ✓ | ✓ |
| Update Status | ✓ | ✓ | ✓ (assigned) |
| Delete | ✓ | ✓ (own) | ✗ |
| **Team** |
| View All | ✓ | ✓ | ✗ |
| Add Member | ✓ | ✓ | ✗ |
| Remove Member | ✓ | ✗ | ✗ |
| Assign to Project | ✓ | ✓ | ✗ |
| **Audit Log** |
| View All | ✓ | ✗ | ✗ |
| Export | ✓ | ✗ | ✗ |

### 4.3 RLS Policies

#### 4.3.1 profiles
```sql
-- Users can view all profiles
CREATE POLICY "Profiles are viewable by authenticated users"
ON public.profiles FOR SELECT
TO authenticated
USING (true);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);
```

#### 4.3.2 user_roles
```sql
-- Only directors can view all roles
CREATE POLICY "Directors can view all roles"
ON public.user_roles FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'director'));

-- Users can view their own role
CREATE POLICY "Users can view own role"
ON public.user_roles FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Only directors can manage roles
CREATE POLICY "Directors can manage roles"
ON public.user_roles FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'director'))
WITH CHECK (public.has_role(auth.uid(), 'director'));
```

#### 4.3.3 projects
```sql
-- Directors can view all projects
CREATE POLICY "Directors can view all projects"
ON public.projects FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'director'));

-- Managers can view their managed projects
CREATE POLICY "Managers can view managed projects"
ON public.projects FOR SELECT
TO authenticated
USING (manager_id = auth.uid());

-- Members can view assigned projects
CREATE POLICY "Members can view assigned projects"
ON public.projects FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.project_members
    WHERE project_id = projects.id
    AND user_id = auth.uid()
  )
);

-- Directors and managers can create projects
CREATE POLICY "Directors and managers can create projects"
ON public.projects FOR INSERT
TO authenticated
WITH CHECK (
  public.has_role(auth.uid(), 'director') OR
  public.has_role(auth.uid(), 'manager')
);

-- Project managers can update their projects
CREATE POLICY "Project managers can update projects"
ON public.projects FOR UPDATE
TO authenticated
USING (
  public.has_role(auth.uid(), 'director') OR
  manager_id = auth.uid()
)
WITH CHECK (
  public.has_role(auth.uid(), 'director') OR
  manager_id = auth.uid()
);

-- Only directors can delete projects
CREATE POLICY "Only directors can delete projects"
ON public.projects FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'director'));
```

---

## 5. API Specification

### 5.1 REST API Endpoints

API menggunakan PostgREST yang otomatis di-generate dari database schema.

#### 5.1.1 Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/v1/signup | Register new user |
| POST | /auth/v1/token?grant_type=password | Login |
| POST | /auth/v1/logout | Logout |
| POST | /auth/v1/recover | Password recovery |
| GET | /auth/v1/user | Get current user |

#### 5.1.2 Profiles

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /rest/v1/profiles | Get all profiles |
| GET | /rest/v1/profiles?id=eq.{id} | Get profile by ID |
| PATCH | /rest/v1/profiles?id=eq.{id} | Update profile |

#### 5.1.3 Projects

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /rest/v1/projects | Get all projects |
| GET | /rest/v1/projects?id=eq.{id} | Get project by ID |
| POST | /rest/v1/projects | Create project |
| PATCH | /rest/v1/projects?id=eq.{id} | Update project |
| DELETE | /rest/v1/projects?id=eq.{id} | Delete project |

#### 5.1.4 Reports

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /rest/v1/reports | Get all reports |
| GET | /rest/v1/reports?project_id=eq.{id} | Get reports by project |
| POST | /rest/v1/reports | Create report |
| PATCH | /rest/v1/reports?id=eq.{id} | Update report |

#### 5.1.5 Issues

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /rest/v1/issues | Get all issues |
| GET | /rest/v1/issues?priority=eq.critical | Get critical issues |
| POST | /rest/v1/issues | Create issue |
| PATCH | /rest/v1/issues?id=eq.{id} | Update issue |

### 5.2 Realtime Subscriptions

```typescript
// Subscribe to project updates
const projectChannel = supabase
  .channel('projects')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'projects'
    },
    (payload) => handleProjectChange(payload)
  )
  .subscribe();

// Subscribe to critical issues
const issueChannel = supabase
  .channel('critical-issues')
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'issues',
      filter: 'priority=eq.critical'
    },
    (payload) => handleCriticalIssue(payload)
  )
  .subscribe();
```

### 5.3 Edge Functions

#### 5.3.1 generate-report-summary
```typescript
// POST /functions/v1/generate-report-summary
// Request
{
  "project_id": "uuid",
  "date_range": {
    "start": "2026-01-01",
    "end": "2026-01-31"
  }
}

// Response
{
  "summary": "AI-generated summary...",
  "key_metrics": {
    "progress_change": 15,
    "issues_resolved": 8,
    "budget_utilization": 0.75
  }
}
```

#### 5.3.2 export-data
```typescript
// POST /functions/v1/export-data
// Request
{
  "type": "projects" | "reports" | "issues",
  "format": "csv" | "xlsx" | "pdf",
  "filters": {
    "status": "in_progress",
    "date_range": {}
  }
}

// Response
{
  "download_url": "https://...",
  "expires_at": "2026-01-15T12:00:00Z"
}
```

---

## 6. Frontend Architecture

### 6.1 State Management

```
┌─────────────────────────────────────────────────────────────┐
│                    State Management                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────┐    ┌──────────────────┐              │
│  │   Server State   │    │   Client State   │              │
│  │  (TanStack Query)│    │  (React Context) │              │
│  ├──────────────────┤    ├──────────────────┤              │
│  │ • Projects data  │    │ • UI state       │              │
│  │ • Reports data   │    │ • Theme          │              │
│  │ • Issues data    │    │ • Sidebar open   │              │
│  │ • Team data      │    │ • Filters        │              │
│  │ • User profile   │    │ • Modal state    │              │
│  └──────────────────┘    └──────────────────┘              │
│                                                              │
│  ┌──────────────────────────────────────────────┐          │
│  │              Auth State (Supabase)            │          │
│  ├──────────────────────────────────────────────┤          │
│  │ • Session management                          │          │
│  │ • Token refresh                               │          │
│  │ • User metadata                               │          │
│  └──────────────────────────────────────────────┘          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 6.2 Query Patterns

```typescript
// Example: useProjects hook
export function useProjects(filters?: ProjectFilters) {
  return useQuery({
    queryKey: ['projects', filters],
    queryFn: async () => {
      let query = supabase
        .from('projects')
        .select(`
          *,
          manager:profiles!manager_id(id, full_name, avatar_url),
          members:project_members(
            user:profiles(id, full_name, avatar_url)
          )
        `);

      if (filters?.status) {
        query = query.eq('status', filters.status);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// Example: useCreateProject mutation
export function useCreateProject() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (project: CreateProjectInput) => {
      const { data, error } = await supabase
        .from('projects')
        .insert(project)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project created successfully');
    },
    onError: (error) => {
      toast.error(`Failed to create project: ${error.message}`);
    },
  });
}
```

### 6.3 Component Patterns

#### 6.3.1 Container/Presenter Pattern
```typescript
// Container: Handles data fetching
function ProjectListContainer() {
  const { data, isLoading, error } = useProjects();
  
  if (isLoading) return <ProjectListSkeleton />;
  if (error) return <ErrorState error={error} />;
  
  return <ProjectList projects={data} />;
}

// Presenter: Pure UI component
function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-4">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
```

#### 6.3.2 Compound Components Pattern
```typescript
// Used for complex UI like DataTable, Filters
<DataTable>
  <DataTable.Header>
    <DataTable.Search />
    <DataTable.Filters />
  </DataTable.Header>
  <DataTable.Body>
    {data.map(row => (
      <DataTable.Row key={row.id}>
        <DataTable.Cell>{row.name}</DataTable.Cell>
      </DataTable.Row>
    ))}
  </DataTable.Body>
  <DataTable.Pagination />
</DataTable>
```

### 6.4 Routing Structure

```typescript
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      // Public routes
      { path: 'login', element: <LoginPage /> },
      
      // Protected routes
      {
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'projects', element: <ProjectsPage /> },
          { path: 'projects/:id', element: <ProjectDetailPage /> },
          { path: 'reports', element: <ReportsPage /> },
          { path: 'issues', element: <IssuesPage /> },
          { path: 'team', element: <TeamPage /> },
          { path: 'analytics', element: <AnalyticsPage /> },
          { path: 'audit-log', element: <AuditLogPage /> },
          { path: 'settings', element: <SettingsPage /> },
        ],
      },
      
      // 404
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
```

---

## 7. Security Specifications

### 7.1 Security Checklist

| Category | Requirement | Implementation |
|----------|-------------|----------------|
| **Authentication** |
| Password strength | Min 8 chars, mixed case, numbers | Supabase Auth config |
| Session management | JWT with refresh tokens | Supabase Auth |
| Session timeout | 1 hour idle, 24 hour max | Supabase Auth config |
| **Authorization** |
| Role-based access | RBAC with 3 roles | RLS policies + has_role() |
| Resource isolation | Users see only authorized data | RLS policies |
| Privilege separation | Roles stored in separate table | user_roles table |
| **Data Protection** |
| Data encryption | TLS in transit, AES at rest | Supabase infrastructure |
| SQL injection | Parameterized queries | Supabase client SDK |
| XSS prevention | React auto-escaping | React + DOMPurify |
| CSRF protection | SameSite cookies | Supabase Auth |
| **Audit** |
| Action logging | All CRUD operations logged | audit_logs table + triggers |
| Log retention | 90 days minimum | Scheduled cleanup |

### 7.2 Security Headers

```typescript
// Implemented via Vite config or edge function
const securityHeaders = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
};
```

### 7.3 Input Validation

```typescript
// Zod schemas for validation
const createProjectSchema = z.object({
  name: z.string().min(1).max(255),
  description: z.string().max(5000).optional(),
  location: z.string().max(255).optional(),
  budget: z.number().min(0).max(999999999999.99),
  start_date: z.string().datetime().optional(),
  due_date: z.string().datetime().optional(),
});

const createIssueSchema = z.object({
  project_id: z.string().uuid(),
  title: z.string().min(1).max(255),
  description: z.string().max(10000).optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
});
```

---

## 8. Performance Requirements

### 8.1 Performance Targets

| Metric | Target | Critical Threshold |
|--------|--------|-------------------|
| First Contentful Paint (FCP) | < 1.5s | < 2.5s |
| Largest Contentful Paint (LCP) | < 2.0s | < 3.0s |
| Time to Interactive (TTI) | < 3.0s | < 5.0s |
| Cumulative Layout Shift (CLS) | < 0.1 | < 0.25 |
| First Input Delay (FID) | < 100ms | < 200ms |
| API Response Time (p95) | < 200ms | < 500ms |
| Database Query Time (p95) | < 50ms | < 100ms |

### 8.2 Optimization Strategies

#### 8.2.1 Frontend
```typescript
// Code splitting
const AnalyticsPage = lazy(() => import('./pages/Analytics'));
const AuditLogPage = lazy(() => import('./pages/AuditLog'));

// Image optimization
<img 
  src={project.thumbnail}
  loading="lazy"
  decoding="async"
  alt={project.name}
/>

// Query optimization
const { data } = useQuery({
  queryKey: ['projects'],
  queryFn: fetchProjects,
  staleTime: 1000 * 60 * 5,  // Cache for 5 min
  gcTime: 1000 * 60 * 30,    // Keep in cache 30 min
});
```

#### 8.2.2 Database
```sql
-- Proper indexing
CREATE INDEX CONCURRENTLY idx_projects_status_due_date 
ON public.projects(status, due_date);

-- Query optimization with views
CREATE VIEW project_summary AS
SELECT 
  p.id,
  p.name,
  p.status,
  p.progress,
  COUNT(DISTINCT pm.user_id) as team_size,
  COUNT(DISTINCT i.id) FILTER (WHERE i.status = 'open') as open_issues
FROM projects p
LEFT JOIN project_members pm ON p.id = pm.project_id
LEFT JOIN issues i ON p.id = i.project_id
GROUP BY p.id;
```

### 8.3 Caching Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                    Caching Layers                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Layer 1: Browser Cache                                      │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ • Static assets (JS, CSS, images): 1 year           │   │
│  │ • API responses: TanStack Query in-memory cache     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  Layer 2: CDN Cache (Lovable Edge)                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ • Static files with content hashing                  │   │
│  │ • Edge caching for faster delivery                   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  Layer 3: Database Query Cache                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ • PostgreSQL query plan caching                      │   │
│  │ • Connection pooling via PgBouncer                   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 9. Error Handling

### 9.1 Error Categories

| Category | HTTP Code | Handling |
|----------|-----------|----------|
| Validation Error | 400 | Show field-specific errors |
| Unauthorized | 401 | Redirect to login |
| Forbidden | 403 | Show access denied message |
| Not Found | 404 | Show not found page |
| Conflict | 409 | Show conflict resolution UI |
| Server Error | 500 | Show generic error + retry |
| Service Unavailable | 503 | Show maintenance message |

### 9.2 Error Handling Implementation

```typescript
// Global error boundary
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log to error tracking service
    console.error('React Error Boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}

// Query error handling
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors
        if (error?.status >= 400 && error?.status < 500) {
          return false;
        }
        return failureCount < 3;
      },
      onError: (error) => {
        if (error?.status === 401) {
          // Redirect to login
          window.location.href = '/login';
        }
      },
    },
    mutations: {
      onError: (error) => {
        toast.error(error.message || 'An error occurred');
      },
    },
  },
});
```

### 9.3 Error Response Format

```typescript
interface ApiError {
  code: string;           // Machine-readable error code
  message: string;        // Human-readable message
  details?: {
    field?: string;       // Field that caused error
    reason?: string;      // Specific reason
  }[];
  requestId?: string;     // For debugging
}

// Example error response
{
  "code": "VALIDATION_ERROR",
  "message": "Invalid project data",
  "details": [
    {
      "field": "budget",
      "reason": "Budget must be a positive number"
    }
  ],
  "requestId": "req_abc123"
}
```

---

## 10. Testing Strategy

### 10.1 Testing Pyramid

```
                    ┌───────────┐
                    │    E2E    │  5%
                    │  (Cypress)│
                    └─────┬─────┘
                          │
               ┌──────────┴──────────┐
               │    Integration      │  15%
               │  (React Testing Lib)│
               └──────────┬──────────┘
                          │
          ┌───────────────┴───────────────┐
          │           Unit Tests          │  80%
          │   (Vitest, Testing Library)   │
          └───────────────────────────────┘
```

### 10.2 Test Coverage Requirements

| Category | Minimum Coverage |
|----------|-----------------|
| Utility functions | 90% |
| Hooks | 85% |
| Components | 75% |
| Pages | 70% |
| Overall | 80% |

### 10.3 Testing Examples

```typescript
// Unit test example
describe('formatCurrency', () => {
  it('formats number to IDR currency', () => {
    expect(formatCurrency(1500000000)).toBe('Rp 1.500.000.000');
  });

  it('handles zero', () => {
    expect(formatCurrency(0)).toBe('Rp 0');
  });
});

// Component test example
describe('ProjectCard', () => {
  it('renders project information', () => {
    const project = mockProject({ name: 'Test Project', progress: 75 });
    
    render(<ProjectCard project={project} />);
    
    expect(screen.getByText('Test Project')).toBeInTheDocument();
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('shows correct status badge', () => {
    const project = mockProject({ status: 'in_progress' });
    
    render(<ProjectCard project={project} />);
    
    expect(screen.getByText('In Progress')).toHaveClass('bg-blue-100');
  });
});

// Integration test example
describe('ProjectsPage', () => {
  it('loads and displays projects', async () => {
    server.use(
      rest.get('/rest/v1/projects', (req, res, ctx) => {
        return res(ctx.json(mockProjects));
      })
    );

    render(<ProjectsPage />);

    await waitFor(() => {
      expect(screen.getByText('Tower Residence')).toBeInTheDocument();
    });
  });
});

// E2E test example
describe('Report Approval Flow', () => {
  it('allows director to approve report', () => {
    cy.login('director@example.com', 'password');
    cy.visit('/reports');
    
    cy.contains('Pending Review').click();
    cy.get('[data-testid="report-card"]').first().click();
    cy.get('[data-testid="approve-button"]').click();
    
    cy.contains('Report approved successfully').should('be.visible');
  });
});
```

---

## 11. Deployment & DevOps

### 11.1 Deployment Pipeline

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Commit    │────►│    Build    │────►│    Test     │────►│   Deploy    │
│   (GitHub)  │     │   (Vite)    │     │  (Vitest)   │     │  (Lovable)  │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
                           │                   │                   │
                           ▼                   ▼                   ▼
                    ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
                    │  TypeScript │     │  Unit Tests │     │   Preview   │
                    │    Check    │     │ Integration │     │ Environment │
                    └─────────────┘     └─────────────┘     └─────────────┘
                           │                   │                   │
                           ▼                   ▼                   ▼
                    ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
                    │    Lint     │     │  Coverage   │     │ Production  │
                    │   (ESLint)  │     │   Report    │     │   Deploy    │
                    └─────────────┘     └─────────────┘     └─────────────┘
```

### 11.2 Environment Configuration

| Environment | URL | Purpose |
|-------------|-----|---------|
| Development | localhost:5173 | Local development |
| Preview | {branch}-preview.lovable.app | PR previews |
| Staging | staging.proreport.app | Pre-production testing |
| Production | proreport.app | Live application |

### 11.3 Monitoring & Observability

```
┌─────────────────────────────────────────────────────────────┐
│                    Monitoring Stack                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Application Monitoring                                      │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ • Error tracking (Console logs)                      │   │
│  │ • Performance metrics (Web Vitals)                   │   │
│  │ • User analytics (Optional: GA4, Mixpanel)           │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  Infrastructure Monitoring                                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ • Database health (Supabase Dashboard)               │   │
│  │ • Edge function logs                                 │   │
│  │ • API request/response times                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  Alerting                                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ • Error rate thresholds                              │   │
│  │ • Response time degradation                          │   │
│  │ • Database connection issues                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 12. Appendix

### 12.1 Glossary

| Term | Definition |
|------|------------|
| RLS | Row Level Security - PostgreSQL feature untuk membatasi akses data per row |
| JWT | JSON Web Token - Format token untuk autentikasi |
| PostgREST | Library yang auto-generate REST API dari PostgreSQL schema |
| Edge Function | Serverless function yang berjalan di edge network |
| RBAC | Role-Based Access Control - Sistem otorisasi berbasis role |

### 12.2 Reference Links

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [TanStack Query](https://tanstack.com/query)
- [Supabase Documentation](https://supabase.com/docs)

### 12.3 Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-01-15 | System | Initial document |

---

**Document Status:** Draft  
**Next Review Date:** 2026-02-15  
**Approvers:** Technical Lead, Project Manager
