import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const users = [
      { email: "director@proreport.com", password: "password123", full_name: "Pak Direktur Utama", role: "director", department: "Executive", position: "Direktur Utama" },
      { email: "manager@proreport.com", password: "password123", full_name: "Ir. Budi Santoso", role: "manager", department: "Engineering", position: "Project Manager" },
    ];

    const createdUsers: { id: string; role: string }[] = [];

    for (const u of users) {
      // Check if user exists
      const { data: existing } = await supabase.auth.admin.listUsers();
      const found = existing?.users?.find((eu: any) => eu.email === u.email);

      let userId: string;
      if (found) {
        userId = found.id;
      } else {
        const { data, error } = await supabase.auth.admin.createUser({
          email: u.email,
          password: u.password,
          email_confirm: true,
          user_metadata: { full_name: u.full_name },
        });
        if (error) throw error;
        userId = data.user.id;
      }

      // Update profile
      await supabase.from("profiles").upsert({
        id: userId,
        full_name: u.full_name,
        department: u.department,
        position: u.position,
      });

      // Set role (upsert)
      await supabase.from("user_roles").upsert(
        { user_id: userId, role: u.role },
        { onConflict: "user_id,role" }
      );

      createdUsers.push({ id: userId, role: u.role });
    }

    const directorId = createdUsers.find((u) => u.role === "director")!.id;
    const managerId = createdUsers.find((u) => u.role === "manager")!.id;

    // Check if projects exist
    const { data: existingProjects } = await supabase.from("projects").select("id").limit(1);
    if (existingProjects && existingProjects.length > 0) {
      return new Response(JSON.stringify({ message: "Seed data already exists", users: createdUsers }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Insert projects
    const { data: projects, error: projErr } = await supabase.from("projects").insert([
      { name: "Pembangunan Jalan Tol Semarang-Solo", description: "Proyek pembangunan jalan tol sepanjang 72km menghubungkan Semarang dan Solo", location: "Semarang, Jawa Tengah", status: "in_progress", progress: 75, budget: 600000000000, spent_budget: 450000000000, start_date: "2024-01-15", due_date: "2026-03-30", manager_id: managerId, created_by: directorId },
      { name: "Renovasi Gedung Perkantoran Jakarta", description: "Renovasi total gedung perkantoran 20 lantai di Jakarta Selatan", location: "Jakarta Selatan", status: "in_progress", progress: 45, budget: 200000000000, spent_budget: 180000000000, start_date: "2024-06-01", due_date: "2025-06-30", manager_id: managerId, created_by: directorId },
      { name: "Konstruksi Jembatan Surabaya", description: "Pembangunan jembatan bentang panjang di Surabaya", location: "Surabaya, Jawa Timur", status: "on_hold", progress: 30, budget: 350000000000, spent_budget: 120000000000, start_date: "2024-03-01", due_date: "2025-12-31", manager_id: managerId, created_by: directorId },
      { name: "Pembangunan Pelabuhan Makassar", description: "Proyek pembangunan pelabuhan baru di Makassar", location: "Makassar, Sulawesi Selatan", status: "in_progress", progress: 92, budget: 850000000000, spent_budget: 780000000000, start_date: "2023-01-01", due_date: "2025-02-28", manager_id: managerId, created_by: directorId },
      { name: "Konstruksi Bandara Internasional Bali", description: "Pembangunan bandara internasional baru di Bali", location: "Bali", status: "in_progress", progress: 60, budget: 2000000000000, spent_budget: 1200000000000, start_date: "2024-01-01", due_date: "2026-12-31", manager_id: managerId, created_by: directorId },
      { name: "Pembangunan PLTA Kalimantan", description: "Proyek pembangunan pembangkit listrik tenaga air di Kalimantan Timur", location: "Kalimantan Timur", status: "planning", progress: 25, budget: 1500000000000, spent_budget: 500000000000, start_date: "2025-01-01", due_date: "2027-06-30", manager_id: managerId, created_by: directorId },
    ]).select();

    if (projErr) throw projErr;

    // Insert reports
    await supabase.from("reports").insert([
      { project_id: projects![0].id, title: "Laporan Mingguan #12 - Jalan Tol Semarang", content: "Progress minggu ini: pengaspalan seksi 3 selesai 80%.", report_type: "weekly", status: "submitted", submitted_by: managerId, submitted_at: "2026-03-10T08:00:00Z" },
      { project_id: projects![0].id, title: "Laporan Bulanan Januari 2026", content: "Rekapitulasi progress dan anggaran bulan Januari.", report_type: "monthly", status: "approved", submitted_by: managerId, approved_by: directorId, submitted_at: "2026-02-01T08:00:00Z", approved_at: "2026-02-03T10:00:00Z" },
      { project_id: projects![1].id, title: "Laporan Mingguan #8 - Renovasi Jakarta", content: "Pekerjaan interior lantai 10-15 sedang berjalan.", report_type: "weekly", status: "draft", submitted_by: managerId },
      { project_id: projects![2].id, title: "Laporan Bulanan Februari 2026", content: "Proyek tertunda karena masalah perizinan.", report_type: "monthly", status: "submitted", submitted_by: managerId, submitted_at: "2026-03-01T08:00:00Z" },
    ]);

    // Insert issues
    await supabase.from("issues").insert([
      { project_id: projects![1].id, title: "Budget Overrun - Renovasi Jakarta", description: "Budget sudah mencapai 90% tapi progress baru 45%.", priority: "critical", status: "open", reported_by: managerId },
      { project_id: projects![2].id, title: "Keterlambatan Pengiriman Material", description: "Material baja dari supplier terlambat 2 minggu.", priority: "high", status: "in_progress", reported_by: managerId, assigned_to: managerId },
      { project_id: projects![0].id, title: "Kendala Cuaca", description: "Hujan lebat menghambat pekerjaan pengaspalan.", priority: "medium", status: "resolved", reported_by: managerId, assigned_to: managerId, resolved_at: "2026-03-05T10:00:00Z" },
      { project_id: projects![4].id, title: "Izin Lingkungan Belum Terbit", description: "AMDAL masih dalam proses review.", priority: "high", status: "open", reported_by: managerId },
    ]);

    // Insert milestones
    await supabase.from("milestones").insert([
      { project_id: projects![0].id, name: "Selesai Pengaspalan Seksi 1-3", target_date: "2025-12-31", completed_date: "2025-12-20", status: "completed" },
      { project_id: projects![0].id, name: "Selesai Seluruh Pengaspalan", target_date: "2026-02-28", status: "in_progress" },
      { project_id: projects![0].id, name: "Grand Opening", target_date: "2026-03-30", status: "pending" },
      { project_id: projects![1].id, name: "Selesai Interior Lantai 1-10", target_date: "2025-04-30", status: "delayed" },
      { project_id: projects![4].id, name: "Fondasi Terminal", target_date: "2025-06-30", status: "in_progress" },
    ]);

    // Insert project members
    await supabase.from("project_members").insert([
      { project_id: projects![0].id, user_id: managerId, role: "manager" },
      { project_id: projects![1].id, user_id: managerId, role: "manager" },
      { project_id: projects![2].id, user_id: managerId, role: "manager" },
      { project_id: projects![3].id, user_id: managerId, role: "manager" },
      { project_id: projects![4].id, user_id: managerId, role: "manager" },
      { project_id: projects![5].id, user_id: managerId, role: "manager" },
    ]);

    return new Response(JSON.stringify({ 
      message: "Seed data created successfully",
      users: createdUsers,
      projects: projects?.length,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
