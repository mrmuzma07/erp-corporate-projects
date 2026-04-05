import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign,
  Edit,
  Download
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectTimeline } from "@/components/project-detail/ProjectTimeline";
import { ProjectPhotos } from "@/components/project-detail/ProjectPhotos";
import { ProjectReportHistory } from "@/components/project-detail/ProjectReportHistory";
import { ProjectOverview } from "@/components/project-detail/ProjectOverview";
import { useProject, mapProjectStatus } from "@/hooks/use-projects";

const statusConfig = {
  "on-track": { label: "On Track", className: "bg-success/15 text-success border-success/30" },
  "at-risk": { label: "At Risk", className: "bg-warning/15 text-warning border-warning/30" },
  "delayed": { label: "Delayed", className: "bg-danger/15 text-danger border-danger/30" },
  "completed": { label: "Completed", className: "bg-accent/15 text-accent border-accent/30" },
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
};

const formatDate = (dateStr: string | null) => {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("id-ID", { month: "short", year: "numeric" });
};

const ProjectDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: project, isLoading, error } = useProject(id);

  if (isLoading) {
    return (
      <DashboardLayout>
        <DashboardHeader title="Memuat..." subtitle="" />
        <div className="p-6 space-y-6">
          <Skeleton className="h-10 w-48" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-24 rounded-xl" />
        </div>
      </DashboardLayout>
    );
  }

  if (!project) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <p className="text-muted-foreground">Proyek tidak ditemukan</p>
          <Link to="/projects">
            <Button variant="outline" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Projects
            </Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const uiStatus = mapProjectStatus(project.status);
  const statusInfo = statusConfig[uiStatus];
  const budgetPercentage = project.budget > 0 ? (project.spent_budget / project.budget) * 100 : 0;

  return (
    <DashboardLayout>
      <DashboardHeader 
        title={project.name} 
        subtitle={project.location || ""}
      />

      <div className="p-6 space-y-6">
        {/* Back Button & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-between"
        >
          <Link to="/projects">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Projects
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button size="sm" className="gap-2 gradient-accent text-white">
              <Edit className="h-4 w-4" />
              Edit Proyek
            </Button>
          </div>
        </motion.div>

        {/* Project Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          <div className="rounded-xl border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Status</span>
              <Badge variant="outline" className={cn("text-xs", statusInfo.className)}>
                {statusInfo.label}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{project.location || "-"}</span>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Timeline</span>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">{formatDate(project.start_date)} - {formatDate(project.due_date)}</p>
            <p className="text-xs text-muted-foreground mt-1">Durasi proyek</p>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Tim</span>
              <Users className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">-</p>
            <p className="text-xs text-muted-foreground mt-1">Anggota tim</p>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Budget</span>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">
              {formatCurrency(project.spent_budget)} / {formatCurrency(project.budget)}
            </p>
            <Progress 
              value={budgetPercentage} 
              className={cn(
                "h-1.5 mt-2",
                budgetPercentage > 90 && "[&>div]:bg-danger",
                budgetPercentage > 75 && budgetPercentage <= 90 && "[&>div]:bg-warning"
              )} 
            />
          </div>
        </motion.div>

        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="rounded-xl border bg-card p-5 shadow-card"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Progress Keseluruhan</h3>
            <span className="text-2xl font-bold text-primary">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-3" />
          <p className="text-sm text-muted-foreground mt-3">{project.description || ""}</p>
        </motion.div>

        {/* Tabs Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="bg-muted/50">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="photos">Dokumentasi Foto</TabsTrigger>
              <TabsTrigger value="reports">History Laporan</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <ProjectOverview projectId={project.id} />
            </TabsContent>

            <TabsContent value="timeline" className="space-y-4">
              <ProjectTimeline projectId={project.id} />
            </TabsContent>

            <TabsContent value="photos" className="space-y-4">
              <ProjectPhotos projectId={project.id} />
            </TabsContent>

            <TabsContent value="reports" className="space-y-4">
              <ProjectReportHistory projectId={project.id} />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default ProjectDetailPage;
