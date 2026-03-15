
-- Fix WARN 1: Set search_path on update_updated_at_column
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Fix WARN 2 & 3: Tighten permissive policies on issues INSERT and audit_logs INSERT
DROP POLICY "Authenticated users can create issues" ON public.issues;
CREATE POLICY "Authenticated users can create issues"
  ON public.issues FOR INSERT TO authenticated
  WITH CHECK (reported_by = auth.uid());

DROP POLICY "Authenticated users can insert audit logs" ON public.audit_logs;
CREATE POLICY "Authenticated users can insert audit logs"
  ON public.audit_logs FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());
