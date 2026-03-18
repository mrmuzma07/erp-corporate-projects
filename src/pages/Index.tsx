import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { KPICard } from "@/components/dashboard/KPICard";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { CriticalIssueCard } from "@/components/dashboard/CriticalIssueCard";
import { ProgressChart } from "@/components/charts/ProgressChart";
import { BudgetChart } from "@/components/charts/BudgetChart";
import { useProjects, mapProjectStatus } from "@/hooks/use-projects";
import { useIssues } from "@/hooks/use-issues";
import {
  FolderKanban, CheckCircle, AlertTriangle, Wallet, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "react-router-dom";
import { useMemo } from "react";

const Index = () => {
  const { data: projects, isLoading: loadingProjects } = useProjects();
  const { data: issues, isLoading: loadingIssues } = useIssues();
  const navigate = useNavigate();

  const activeProjects = useMemo(
    () => (projects || []).filter((p) => p.status !== "completed" && p.status !== "cancelled"),
    [projects]
  );

  const uiProjects = useMemo(
    () =>
      activeProjects.map((p) => ({
        id: p.id,
        name: p.name,
        location: p.location || "-",
        progress: p.progress,
        status: mapProjectStatus(p.status),
        budget: { used: Number(p.spent_budget), total: Number(p.budget) },
        teamSize: 0,
        dueDate: p.due_date
          ? new Date(p.due_date).toLocaleDateString("id-ID", { month: "short", year: "numeric" })
          : "-",
      })),
    [activeProjects]
  );

  const onTrackCount = uiProjects.filter((p) => p.status === "on-track").length;
  const atRiskCount = uiProjects.filter((p) => p.status === "at-risk" || p.status === "delayed").length;
  const totalBudget = activeProjects.reduce((s, p) => s + Number(p.budget), 0);
  const totalSpent = activeProjects.reduce((s, p) => s + Number(p.spent_budget), 0);
  const budgetUtil = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  const kpiData = [
    { title: "Total Proyek Aktif", value: activeProjects.length, icon: FolderKanban, variant: "default" as const },
    { title: "On Track", value: onTrackCount, icon: CheckCircle, variant: "success" as const },
    { title: "At Risk / Delayed", value: atRiskCount, icon: AlertTriangle, variant: "warning" as const },
    { title: "Budget Utilization", value: `${budgetUtil}%`, icon: Wallet, variant: "accent" as const },
  ];

  const criticalIssues = useMemo(
    () =>
      (issues || [])
        .filter((i) => i.status !== "closed" && i.status !== "resolved" && (i.priority === "high" || i.priority === "critical"))
        .slice(0, 6)
        .map((i) => ({
          id: i.id,
          title: i.title,
          projectName: i.project_id,
          reportedBy: i.reported_by || "-",
          reportedAt: new Date(i.created_at).toLocaleDateString("id-ID"),
          urgency: (i.priority === "critical" ? "high" : i.priority) as "low" | "medium" | "high",
          status: (i.status === "in_progress" ? "in-progress" : i.status) as "open" | "in-progress" | "resolved",
          description: i.description || "",
        })),
    [issues]
  );

  const isLoading = loadingProjects || loadingIssues;

  return (
    <DashboardLayout>
      <DashboardHeader title="Executive Dashboard" subtitle="Overview semua proyek perusahaan" />

      <div className="p-6 space-y-6">
        {/* KPI Cards */}
        <section>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {isLoading
              ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)
              : kpiData.map((kpi, index) => <KPICard key={kpi.title} {...kpi} delay={index} />)}
          </div>
        </section>

        {/* Charts */}
        <section className="grid gap-6 lg:grid-cols-2">
          <ProgressChart projects={activeProjects} />
          <BudgetChart projects={activeProjects} />
        </section>

        {/* Projects */}
        <section>
          <Tabs defaultValue="all" className="w-full">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Project Overview</h2>
                <p className="text-sm text-muted-foreground">Status terkini semua proyek</p>
              </div>
              <TabsList className="bg-muted/50">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="on-track">On Track</TabsTrigger>
                <TabsTrigger value="at-risk">At Risk</TabsTrigger>
                <TabsTrigger value="delayed">Delayed</TabsTrigger>
              </TabsList>
            </div>

            {(["all", "on-track", "at-risk", "delayed"] as const).map((tab) => (
              <TabsContent key={tab} value={tab} className="mt-0">
                <div className="grid gap-4 md:grid-cols-2">
                  {isLoading
                    ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-xl" />)
                    : uiProjects
                        .filter((p) => tab === "all" || p.status === tab)
                        .map((project, index) => <ProjectCard key={project.id} project={project} delay={index} />)}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>

        {/* Critical Issues */}
        {criticalIssues.length > 0 && (
          <section>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Critical Issues</h2>
                  <p className="text-sm text-muted-foreground">Kendala yang membutuhkan perhatian segera</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate("/issues")}>
                  View All Issues
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {criticalIssues.map((issue, index) => (
                  <CriticalIssueCard key={issue.id} issue={issue} delay={index} />
                ))}
              </div>
            </motion.div>
          </section>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Index;
