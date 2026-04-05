import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";

export interface Project {
  id: string;
  name: string;
  description: string | null;
  location: string | null;
  status: "planning" | "in_progress" | "on_hold" | "completed" | "cancelled";
  progress: number;
  budget: number;
  spent_budget: number;
  start_date: string | null;
  due_date: string | null;
  manager_id: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

// Map DB status to UI status
export function mapProjectStatus(status: Project["status"]): "on-track" | "at-risk" | "delayed" | "completed" {
  switch (status) {
    case "completed": return "completed";
    case "on_hold": return "delayed";
    case "cancelled": return "at-risk";
    case "in_progress": return "on-track";
    case "planning": return "on-track";
    default: return "on-track";
  }
}

export function useProject(id: string | undefined) {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data as Project | null;
    },
    enabled: !!id,
  });
}

export function useProjects() {
  const query = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Project[];
    },
  });

  // Real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel("projects-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "projects" },
        () => {
          query.refetch();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [query.refetch]);

  return query;
}
