import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Report {
  id: string;
  project_id: string;
  title: string;
  report_type: "daily" | "weekly" | "monthly" | "quarterly";
  status: "draft" | "submitted" | "approved" | "rejected";
  submitted_by: string | null;
  approved_by: string | null;
  content: string | null;
  created_at: string;
  submitted_at: string | null;
  approved_at: string | null;
}

export function usePendingReports() {
  return useQuery({
    queryKey: ["reports", "pending"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reports")
        .select("*, projects(name)")
        .eq("status", "submitted")
        .order("submitted_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}
