import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User, Session } from "@supabase/supabase-js";

export type AppRole = "director" | "manager" | "member";

interface AuthState {
  user: User | null;
  session: Session | null;
  role: AppRole | null;
  profile: { full_name: string; avatar_url: string | null; department: string | null; position: string | null } | null;
  loading: boolean;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    session: null,
    role: null,
    profile: null,
    loading: true,
  });

  const fetchUserMeta = useCallback(async (userId: string) => {
    const [roleRes, profileRes] = await Promise.all([
      supabase.from("user_roles").select("role").eq("user_id", userId).limit(1).single(),
      supabase.from("profiles").select("full_name, avatar_url, department, position").eq("id", userId).single(),
    ]);
    return {
      role: (roleRes.data?.role as AppRole) ?? "member",
      profile: profileRes.data ?? null,
    };
  }, []);

  useEffect(() => {
    // Set up auth listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        // Use setTimeout to avoid potential deadlocks with Supabase auth
        setTimeout(async () => {
          const meta = await fetchUserMeta(session.user.id);
          setState({ user: session.user, session, role: meta.role, profile: meta.profile, loading: false });
        }, 0);
      } else {
        setState({ user: null, session: null, role: null, profile: null, loading: false });
      }
    });

    // THEN check initial session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const meta = await fetchUserMeta(session.user.id);
        setState({ user: session.user, session, role: meta.role, profile: meta.profile, loading: false });
      } else {
        setState(prev => ({ ...prev, loading: false }));
      }
    });

    return () => subscription.unsubscribe();
  }, [fetchUserMeta]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: window.location.origin,
      },
    });
    return { error };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const hasRole = (role: AppRole) => state.role === role;
  const isDirector = () => state.role === "director";
  const isManager = () => state.role === "manager";

  return { ...state, signIn, signUp, signOut, hasRole, isDirector, isManager };
}
