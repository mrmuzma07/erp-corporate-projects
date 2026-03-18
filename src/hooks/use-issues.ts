import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";

export interface Issue {
  id: string;
  project_id: string;
  title: string;
  description: string | null;
  priority: "low" | "medium" | "high" | "critical";
  status: "open" | "in_progress" | "resolved" | "closed";
  reported_by: string | null;
  assigned_to: string | null;
  created_at: string;
  resolved_at: string | null;
}

export function useIssues() {
  const query = useQuery({
    queryKey: ["issues"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("issues")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Issue[];
    },
  });

  useEffect(() => {
    const channel = supabase
      .channel("issues-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "issues" }, () => {
        query.refetch();
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [query.refetch]);

  return query;
}
