
-- Fix infinite recursion: project_members SELECT policy references itself
DROP POLICY IF EXISTS "Project members viewable by project participants" ON public.project_members;

CREATE POLICY "Project members viewable by project participants"
ON public.project_members
FOR SELECT
TO authenticated
USING (
  has_role(auth.uid(), 'director'::app_role)
  OR user_id = auth.uid()
  OR EXISTS (
    SELECT 1 FROM projects p
    WHERE p.id = project_members.project_id AND p.manager_id = auth.uid()
  )
);

-- Also fix projects "Members can view assigned projects" to use security definer function
-- to avoid circular dependency with project_members
DROP POLICY IF EXISTS "Members can view assigned projects" ON public.projects;

CREATE OR REPLACE FUNCTION public.is_project_member(_user_id uuid, _project_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.project_members
    WHERE user_id = _user_id AND project_id = _project_id
  )
$$;

CREATE POLICY "Members can view assigned projects"
ON public.projects
FOR SELECT
TO authenticated
USING (public.is_project_member(auth.uid(), id));
