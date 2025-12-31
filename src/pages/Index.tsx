import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { KPICard } from "@/components/dashboard/KPICard";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { PendingReportCard } from "@/components/dashboard/PendingReportCard";
import { CriticalIssueCard } from "@/components/dashboard/CriticalIssueCard";
import { ProgressChart } from "@/components/charts/ProgressChart";
import { BudgetChart } from "@/components/charts/BudgetChart";
import {
  FolderKanban,
  CheckCircle,
  AlertTriangle,
  Wallet,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock data
const kpiData = [
  {
    title: "Total Proyek Aktif",
    value: 12,
    change: { value: 8, type: "increase" as const },
    icon: FolderKanban,
    variant: "default" as const,
  },
  {
    title: "On Track",
    value: 8,
    change: { value: 12, type: "increase" as const },
    icon: CheckCircle,
    variant: "success" as const,
  },
  {
    title: "At Risk / Delayed",
    value: 4,
    change: { value: 5, type: "decrease" as const },
    icon: AlertTriangle,
    variant: "warning" as const,
  },
  {
    title: "Budget Utilization",
    value: "78%",
    change: { value: 3, type: "neutral" as const },
    icon: Wallet,
    variant: "accent" as const,
  },
];

const projects = [
  {
    id: "1",
    name: "Pembangunan Jalan Tol Semarang-Solo",
    location: "Semarang, Jawa Tengah",
    progress: 75,
    status: "on-track" as const,
    budget: { used: 450000000000, total: 600000000000 },
    teamSize: 24,
    dueDate: "Mar 2026",
  },
  {
    id: "2",
    name: "Renovasi Gedung Perkantoran Jakarta",
    location: "Jakarta Selatan",
    progress: 45,
    status: "at-risk" as const,
    budget: { used: 180000000000, total: 200000000000 },
    teamSize: 15,
    dueDate: "Jun 2025",
  },
  {
    id: "3",
    name: "Konstruksi Jembatan Surabaya",
    location: "Surabaya, Jawa Timur",
    progress: 30,
    status: "delayed" as const,
    budget: { used: 120000000000, total: 350000000000 },
    teamSize: 32,
    dueDate: "Dec 2025",
  },
  {
    id: "4",
    name: "Pembangunan Pelabuhan Makassar",
    location: "Makassar, Sulawesi Selatan",
    progress: 92,
    status: "on-track" as const,
    budget: { used: 780000000000, total: 850000000000 },
    teamSize: 45,
    dueDate: "Feb 2025",
  },
];

const pendingReports = [
  {
    id: "1",
    projectName: "Pembangunan Jalan Tol Semarang-Solo",
    submittedBy: "Budi Santoso",
    submittedAt: "2 jam lalu",
    shift: "Pagi" as const,
    hasIssue: true,
    urgency: "high" as const,
    location: "KM 45",
  },
  {
    id: "2",
    projectName: "Renovasi Gedung Perkantoran Jakarta",
    submittedBy: "Andi Wijaya",
    submittedAt: "3 jam lalu",
    shift: "Pagi" as const,
    hasIssue: false,
    location: "Lantai 5",
  },
  {
    id: "3",
    projectName: "Konstruksi Jembatan Surabaya",
    submittedBy: "Dewi Putri",
    submittedAt: "4 jam lalu",
    shift: "Siang" as const,
    hasIssue: true,
    urgency: "medium" as const,
    location: "Pilar 12",
  },
  {
    id: "4",
    projectName: "Pembangunan Pelabuhan Makassar",
    submittedBy: "Rudi Hartono",
    submittedAt: "5 jam lalu",
    shift: "Pagi" as const,
    hasIssue: false,
    location: "Dermaga A",
  },
];

const criticalIssues = [
  {
    id: "1",
    title: "Keterlambatan Pengiriman Material",
    projectName: "Konstruksi Jembatan Surabaya",
    reportedBy: "Dewi Putri",
    reportedAt: "Hari ini, 09:30",
    urgency: "high" as const,
    status: "open" as const,
    description: "Pengiriman baja tulangan terlambat 5 hari dari jadwal yang ditentukan. Hal ini mempengaruhi jadwal pengecoran pilar utama.",
  },
  {
    id: "2",
    title: "Cuaca Ekstrem Menghambat Pekerjaan",
    projectName: "Pembangunan Jalan Tol Semarang-Solo",
    reportedBy: "Budi Santoso",
    reportedAt: "Kemarin, 16:45",
    urgency: "medium" as const,
    status: "in-progress" as const,
    description: "Hujan deras selama 3 hari terakhir menyebabkan genangan di area kerja dan menghambat pekerjaan pengerasan jalan.",
  },
  {
    id: "3",
    title: "Kekurangan Tenaga Kerja",
    projectName: "Renovasi Gedung Perkantoran Jakarta",
    reportedBy: "Andi Wijaya",
    reportedAt: "2 hari lalu",
    urgency: "medium" as const,
    status: "open" as const,
    description: "10 pekerja mengundurkan diri minggu lalu. Perlu rekrutmen segera untuk memenuhi target timeline proyek.",
  },
];

const Index = () => {
  return (
    <DashboardLayout>
      <DashboardHeader 
        title="Executive Dashboard" 
        subtitle="Overview semua proyek perusahaan"
      />

      <div className="p-6 space-y-6">
        {/* KPI Cards */}
        <section>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {kpiData.map((kpi, index) => (
              <KPICard key={kpi.title} {...kpi} delay={index} />
            ))}
          </div>
        </section>

        {/* Charts */}
        <section className="grid gap-6 lg:grid-cols-2">
          <ProgressChart />
          <BudgetChart />
        </section>

        {/* Projects and Reports */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Projects Overview */}
          <div className="lg:col-span-2">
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

              <TabsContent value="all" className="mt-0">
                <div className="grid gap-4 md:grid-cols-2">
                  {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} delay={index} />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="on-track" className="mt-0">
                <div className="grid gap-4 md:grid-cols-2">
                  {projects
                    .filter((p) => p.status === "on-track")
                    .map((project, index) => (
                      <ProjectCard key={project.id} project={project} delay={index} />
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="at-risk" className="mt-0">
                <div className="grid gap-4 md:grid-cols-2">
                  {projects
                    .filter((p) => p.status === "at-risk")
                    .map((project, index) => (
                      <ProjectCard key={project.id} project={project} delay={index} />
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="delayed" className="mt-0">
                <div className="grid gap-4 md:grid-cols-2">
                  {projects
                    .filter((p) => p.status === "delayed")
                    .map((project, index) => (
                      <ProjectCard key={project.id} project={project} delay={index} />
                    ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Pending Reports */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="rounded-xl border bg-card p-5 shadow-card"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Pending Approval</h3>
                  <p className="text-sm text-muted-foreground">{pendingReports.length} laporan menunggu review</p>
                </div>
                <Button variant="ghost" size="sm" className="text-primary">
                  View All
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>

              <div className="space-y-3">
                {pendingReports.map((report, index) => (
                  <PendingReportCard key={report.id} report={report} delay={index} />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Critical Issues */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Critical Issues</h2>
                <p className="text-sm text-muted-foreground">Kendala yang membutuhkan perhatian segera</p>
              </div>
              <Button variant="outline" size="sm">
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
      </div>
    </DashboardLayout>
  );
};

export default Index;
