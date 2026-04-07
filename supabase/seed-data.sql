-- ============================================
-- ERP Corporate Projects - Seed Data
-- Run this AFTER seed.sql (schema) in SQL Editor
-- ============================================
-- NOTE: profiles reference auth.users, so we need to create
-- auth users first. We'll temporarily disable the FK constraint
-- or create auth users via the dashboard.
--
-- OPTION A: Create users in Supabase Dashboard > Authentication > Users
--   Then run the INSERT statements below.
--
-- OPTION B: Use this SQL to insert directly (requires disabling triggers temporarily)
-- ============================================

-- Temporarily disable the trigger so we can insert profiles manually
ALTER TABLE public.profiles DISABLE TRIGGER ALL;
ALTER TABLE public.user_roles DISABLE TRIGGER ALL;

-- ============================================
-- SEED: profiles
-- ============================================
INSERT INTO public.profiles (id, full_name, department, position, avatar_url, phone, created_at) VALUES
  ('40fed2be-9722-48ec-9b7e-45c77c4811cc', 'Pak Direktur Utama', 'Executive', 'Direktur Utama', NULL, NULL, '2026-03-15T03:12:16.59774+00:00'),
  ('d8afff71-87e8-490d-a592-6c8162ac4be6', 'Ir. Budi Santoso', 'Engineering', 'Project Manager', NULL, NULL, '2026-03-15T03:12:17.363815+00:00'),
  ('e89c9f02-20c2-46c2-89dc-71bd44512acc', 'Mustofa', NULL, NULL, NULL, NULL, '2026-04-05T14:30:08.937051+00:00'),
  ('617c5ef4-bdfd-40a7-8704-f14f232e4088', 'Staff', NULL, NULL, NULL, NULL, '2026-04-05T14:31:30.357113+00:00'),
  ('d49940fe-181c-4787-93be-0bbf4eb7e315', 'supervisor', NULL, NULL, NULL, NULL, '2026-04-05T14:32:19.757083+00:00')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- SEED: user_roles
-- ============================================
INSERT INTO public.user_roles (id, user_id, role, created_at) VALUES
  ('c18e7cda-2e8a-4f0d-a678-96aafdc13a03', '40fed2be-9722-48ec-9b7e-45c77c4811cc', 'member', '2026-03-15T03:12:16.59774+00:00'),
  ('b922ef08-7527-45f5-b037-1920b35d6c7d', '40fed2be-9722-48ec-9b7e-45c77c4811cc', 'director', '2026-03-15T03:12:17.155375+00:00'),
  ('5fed0085-80bc-4889-aec6-6ad55bc919fc', 'd8afff71-87e8-490d-a592-6c8162ac4be6', 'member', '2026-03-15T03:12:17.363815+00:00'),
  ('bb0f6963-7e91-4473-bdaa-baa0296eb259', 'd8afff71-87e8-490d-a592-6c8162ac4be6', 'manager', '2026-03-15T03:12:17.496464+00:00'),
  ('e6cc6d42-a254-4fc6-a796-b3af624c86f1', 'e89c9f02-20c2-46c2-89dc-71bd44512acc', 'member', '2026-04-05T14:30:08.937051+00:00'),
  ('e07285bf-c974-4c33-82cd-a32574d18fb2', '617c5ef4-bdfd-40a7-8704-f14f232e4088', 'member', '2026-04-05T14:31:30.357113+00:00'),
  ('4c389133-1e6c-4764-a244-834c7391a3a6', 'd49940fe-181c-4787-93be-0bbf4eb7e315', 'member', '2026-04-05T14:32:19.757083+00:00')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- SEED: projects
-- ============================================
INSERT INTO public.projects (id, name, description, location, status, progress, budget, spent_budget, start_date, due_date, manager_id, created_by, created_at) VALUES
  ('c15eb2cd-3ff5-421c-a1e4-6392bef9769d', 'Pembangunan Jalan Tol Semarang-Solo', 'Proyek pembangunan jalan tol sepanjang 72km menghubungkan Semarang dan Solo', 'Semarang, Jawa Tengah', 'in_progress', 75, 600000000000, 450000000000, '2024-01-15', '2026-03-30', 'd8afff71-87e8-490d-a592-6c8162ac4be6', '40fed2be-9722-48ec-9b7e-45c77c4811cc', '2026-03-15T03:12:17.618652+00:00'),
  ('ad320944-d742-4a16-94ac-a28f88c1876e', 'Renovasi Gedung Perkantoran Jakarta', 'Renovasi total gedung perkantoran 20 lantai di Jakarta Selatan', 'Jakarta Selatan', 'in_progress', 45, 200000000000, 180000000000, '2024-06-01', '2025-06-30', 'd8afff71-87e8-490d-a592-6c8162ac4be6', '40fed2be-9722-48ec-9b7e-45c77c4811cc', '2026-03-15T03:12:17.618652+00:00'),
  ('1d996cfb-a083-4117-a843-f8931efcde89', 'Konstruksi Jembatan Surabaya', 'Pembangunan jembatan bentang panjang di Surabaya', 'Surabaya, Jawa Timur', 'on_hold', 30, 350000000000, 120000000000, '2024-03-01', '2025-12-31', 'd8afff71-87e8-490d-a592-6c8162ac4be6', '40fed2be-9722-48ec-9b7e-45c77c4811cc', '2026-03-15T03:12:17.618652+00:00'),
  ('7641d177-8ad1-4e0b-b2d5-7af556d375a1', 'Pembangunan Pelabuhan Makassar', 'Proyek pembangunan pelabuhan baru di Makassar', 'Makassar, Sulawesi Selatan', 'in_progress', 92, 850000000000, 780000000000, '2023-01-01', '2025-02-28', 'd8afff71-87e8-490d-a592-6c8162ac4be6', '40fed2be-9722-48ec-9b7e-45c77c4811cc', '2026-03-15T03:12:17.618652+00:00'),
  ('28267078-0c19-42a0-8d1f-4db1a9f406f1', 'Konstruksi Bandara Internasional Bali', 'Pembangunan bandara internasional baru di Bali', 'Bali', 'in_progress', 60, 2000000000000, 1200000000000, '2024-01-01', '2026-12-31', 'd8afff71-87e8-490d-a592-6c8162ac4be6', '40fed2be-9722-48ec-9b7e-45c77c4811cc', '2026-03-15T03:12:17.618652+00:00'),
  ('5208ab0f-6c50-41bf-8bb8-0d53a6a64632', 'Pembangunan PLTA Kalimantan', 'Proyek pembangunan pembangkit listrik tenaga air di Kalimantan Timur', 'Kalimantan Timur', 'planning', 25, 1500000000000, 500000000000, '2025-01-01', '2027-06-30', 'd8afff71-87e8-490d-a592-6c8162ac4be6', '40fed2be-9722-48ec-9b7e-45c77c4811cc', '2026-03-15T03:12:17.618652+00:00')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- SEED: project_members
-- ============================================
INSERT INTO public.project_members (id, project_id, user_id, role, assigned_at) VALUES
  ('20bb5064-f5c6-460b-b708-f387cfa54293', 'c15eb2cd-3ff5-421c-a1e4-6392bef9769d', 'd8afff71-87e8-490d-a592-6c8162ac4be6', 'manager', '2026-03-15T03:12:17.861785+00:00'),
  ('1da87923-e848-4939-b4f1-d73c5a5da9bc', 'ad320944-d742-4a16-94ac-a28f88c1876e', 'd8afff71-87e8-490d-a592-6c8162ac4be6', 'manager', '2026-03-15T03:12:17.861785+00:00'),
  ('95bc7ff7-6fac-44ba-b7ff-fdf2af8d56ef', '1d996cfb-a083-4117-a843-f8931efcde89', 'd8afff71-87e8-490d-a592-6c8162ac4be6', 'manager', '2026-03-15T03:12:17.861785+00:00'),
  ('1881b18b-457b-4aaf-9a6a-fc5ad9cdac2f', '7641d177-8ad1-4e0b-b2d5-7af556d375a1', 'd8afff71-87e8-490d-a592-6c8162ac4be6', 'manager', '2026-03-15T03:12:17.861785+00:00'),
  ('dc6de3da-992f-44b9-a463-54f182e442e6', '28267078-0c19-42a0-8d1f-4db1a9f406f1', 'd8afff71-87e8-490d-a592-6c8162ac4be6', 'manager', '2026-03-15T03:12:17.861785+00:00'),
  ('557ab6c1-3946-4994-9507-807ed43f82e1', '5208ab0f-6c50-41bf-8bb8-0d53a6a64632', 'd8afff71-87e8-490d-a592-6c8162ac4be6', 'manager', '2026-03-15T03:12:17.861785+00:00')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- SEED: reports
-- ============================================
INSERT INTO public.reports (id, project_id, title, content, report_type, status, submitted_by, approved_by, submitted_at, approved_at, created_at) VALUES
  ('a3a930d9-8945-4191-b4a7-853d5a9a18e4', 'c15eb2cd-3ff5-421c-a1e4-6392bef9769d', 'Laporan Mingguan #12 - Jalan Tol Semarang', 'Progress minggu ini: pengaspalan seksi 3 selesai 80%.', 'weekly', 'submitted', 'd8afff71-87e8-490d-a592-6c8162ac4be6', NULL, '2026-03-10T08:00:00+00:00', NULL, '2026-03-15T03:12:17.680478+00:00'),
  ('dc6561cc-6a81-449f-9e94-140523a82435', 'c15eb2cd-3ff5-421c-a1e4-6392bef9769d', 'Laporan Bulanan Januari 2026', 'Rekapitulasi progress dan anggaran bulan Januari.', 'monthly', 'approved', 'd8afff71-87e8-490d-a592-6c8162ac4be6', '40fed2be-9722-48ec-9b7e-45c77c4811cc', '2026-02-01T08:00:00+00:00', '2026-02-03T10:00:00+00:00', '2026-03-15T03:12:17.680478+00:00'),
  ('1e493eab-b3ce-4fae-9499-3329acb5e577', 'ad320944-d742-4a16-94ac-a28f88c1876e', 'Laporan Mingguan #8 - Renovasi Jakarta', 'Pekerjaan interior lantai 10-15 sedang berjalan.', 'weekly', 'draft', 'd8afff71-87e8-490d-a592-6c8162ac4be6', NULL, NULL, NULL, '2026-03-15T03:12:17.680478+00:00'),
  ('78fd0af3-8df1-47d3-882e-897052beda7f', '1d996cfb-a083-4117-a843-f8931efcde89', 'Laporan Bulanan Februari 2026', 'Proyek tertunda karena masalah perizinan.', 'monthly', 'submitted', 'd8afff71-87e8-490d-a592-6c8162ac4be6', NULL, '2026-03-01T08:00:00+00:00', NULL, '2026-03-15T03:12:17.680478+00:00')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- SEED: issues
-- ============================================
INSERT INTO public.issues (id, project_id, title, description, priority, status, reported_by, assigned_to, resolved_at, created_at) VALUES
  ('b1679183-7606-4e59-becf-ec64dc0ec097', 'ad320944-d742-4a16-94ac-a28f88c1876e', 'Budget Overrun - Renovasi Jakarta', 'Budget sudah mencapai 90% tapi progress baru 45%.', 'critical', 'open', 'd8afff71-87e8-490d-a592-6c8162ac4be6', NULL, NULL, '2026-03-15T03:12:17.74236+00:00'),
  ('9df9e948-3158-49a8-bcbd-218ae1c866d2', '1d996cfb-a083-4117-a843-f8931efcde89', 'Keterlambatan Pengiriman Material', 'Material baja dari supplier terlambat 2 minggu.', 'high', 'in_progress', 'd8afff71-87e8-490d-a592-6c8162ac4be6', 'd8afff71-87e8-490d-a592-6c8162ac4be6', NULL, '2026-03-15T03:12:17.74236+00:00'),
  ('f5b53384-3a76-4158-837e-cde7f47c0673', 'c15eb2cd-3ff5-421c-a1e4-6392bef9769d', 'Kendala Cuaca', 'Hujan lebat menghambat pekerjaan pengaspalan.', 'medium', 'resolved', 'd8afff71-87e8-490d-a592-6c8162ac4be6', 'd8afff71-87e8-490d-a592-6c8162ac4be6', '2026-03-05T10:00:00+00:00', '2026-03-15T03:12:17.74236+00:00'),
  ('3c2ed958-a9ec-4fee-89b7-78697b94da30', '28267078-0c19-42a0-8d1f-4db1a9f406f1', 'Izin Lingkungan Belum Terbit', 'AMDAL masih dalam proses review.', 'high', 'open', 'd8afff71-87e8-490d-a592-6c8162ac4be6', NULL, NULL, '2026-03-15T03:12:17.74236+00:00')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- SEED: milestones
-- ============================================
INSERT INTO public.milestones (id, project_id, name, description, target_date, completed_date, status, created_at) VALUES
  ('6cea43c0-be04-49bd-83ea-afe432f63ec8', 'c15eb2cd-3ff5-421c-a1e4-6392bef9769d', 'Selesai Pengaspalan Seksi 1-3', NULL, '2025-12-31', '2025-12-20', 'completed', '2026-03-15T03:12:17.804275+00:00'),
  ('505b9574-6cd1-4a87-80f8-22c472c41da2', 'c15eb2cd-3ff5-421c-a1e4-6392bef9769d', 'Selesai Seluruh Pengaspalan', NULL, '2026-02-28', NULL, 'in_progress', '2026-03-15T03:12:17.804275+00:00'),
  ('7b9fb749-71f8-4d02-a34e-9033893b03d0', 'c15eb2cd-3ff5-421c-a1e4-6392bef9769d', 'Grand Opening', NULL, '2026-03-30', NULL, 'pending', '2026-03-15T03:12:17.804275+00:00'),
  ('75db469e-4757-4ff2-a00c-9a4ed1444d3a', 'ad320944-d742-4a16-94ac-a28f88c1876e', 'Selesai Interior Lantai 1-10', NULL, '2025-04-30', NULL, 'delayed', '2026-03-15T03:12:17.804275+00:00'),
  ('3346de10-45c0-4a50-a09e-b94dcbf7db33', '28267078-0c19-42a0-8d1f-4db1a9f406f1', 'Fondasi Terminal', NULL, '2025-06-30', NULL, 'in_progress', '2026-03-15T03:12:17.804275+00:00')
ON CONFLICT (id) DO NOTHING;

-- Re-enable triggers
ALTER TABLE public.profiles ENABLE TRIGGER ALL;
ALTER TABLE public.user_roles ENABLE TRIGGER ALL;
