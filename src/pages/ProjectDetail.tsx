import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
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

// Mock data - in real app would fetch from API
const projectsData: Record<string, {
  id: string;
  name: string;
  location: string;
  description: string;
  progress: number;
  status: "on-track" | "at-risk" | "delayed" | "completed";
  budget: { used: number; total: number };
  teamSize: number;
  startDate: string;
  dueDate: string;
  manager: string;
}> = {
  "1": {
    id: "1",
    name: "Pembangunan Jalan Tol Semarang-Solo",
    location: "Semarang, Jawa Tengah",
    description: "Proyek pembangunan jalan tol sepanjang 75 km yang menghubungkan Semarang dengan Solo untuk meningkatkan konektivitas dan efisiensi transportasi di Jawa Tengah.",
    progress: 75,
    status: "on-track",
    budget: { used: 450000000000, total: 600000000000 },
    teamSize: 24,
    startDate: "Jan 2024",
    dueDate: "Mar 2026",
    manager: "Ir. Budi Santoso",
  },
  "2": {
    id: "2",
    name: "Renovasi Gedung Perkantoran Jakarta",
    location: "Jakarta Selatan",
    description: "Renovasi menyeluruh gedung perkantoran 25 lantai meliputi struktur, MEP, dan interior modern.",
    progress: 45,
    status: "at-risk",
    budget: { used: 180000000000, total: 200000000000 },
    teamSize: 15,
    startDate: "Jun 2024",
    dueDate: "Jun 2025",
    manager: "Dewi Kusuma, ST",
  },
  "3": {
    id: "3",
    name: "Konstruksi Jembatan Surabaya",
    location: "Surabaya, Jawa Timur",
    description: "Pembangunan jembatan bentang panjang 800m di atas Sungai Brantas untuk menghubungkan dua kawasan industri.",
    progress: 30,
    status: "delayed",
    budget: { used: 120000000000, total: 350000000000 },
    teamSize: 32,
    startDate: "Mar 2024",
    dueDate: "Dec 2025",
    manager: "Ahmad Faisal, MT",
  },
  "4": {
    id: "4",
    name: "Pembangunan Pelabuhan Makassar",
    location: "Makassar, Sulawesi Selatan",
    description: "Pembangunan pelabuhan internasional dengan kapasitas bongkar muat 500.000 TEU per tahun.",
    progress: 92,
    status: "on-track",
    budget: { used: 780000000000, total: 850000000000 },
    teamSize: 45,
    startDate: "Jan 2023",
    dueDate: "Feb 2025",
    manager: "Andi Pratama, ST",
  },
  "5": {
    id: "5",
    name: "Konstruksi Bandara Internasional Bali",
    location: "Bali",
    description: "Pembangunan bandara internasional baru dengan kapasitas 25 juta penumpang per tahun.",
    progress: 60,
    status: "on-track",
    budget: { used: 1200000000000, total: 2000000000000 },
    teamSize: 120,
    startDate: "Jun 2023",
    dueDate: "Dec 2026",
    manager: "I Made Wijaya, ST",
  },
  "6": {
    id: "6",
    name: "Pembangunan PLTA Kalimantan",
    location: "Kalimantan Timur",
    description: "Pembangunan pembangkit listrik tenaga air dengan kapasitas 1000 MW untuk memenuhi kebutuhan energi Kalimantan.",
    progress: 25,
    status: "on-track",
    budget: { used: 500000000000, total: 1500000000000 },
    teamSize: 85,
    startDate: "Jan 2024",
    dueDate: "Jun 2027",
    manager: "Hendra Kurniawan, MT",
  },
};

const statusConfig = {
  "on-track": { label: "On Track", className: "bg-success/15 text-success border-success/30" },
  "at-risk": { label: "At Risk", className: "bg-warning/15 text-warning border-warning/30" },
  "delayed": { label: "Delayed", className: "bg-danger/15 text-danger border-danger/30" },
  "completed": { label: "Completed", className: "bg-accent/15 text-accent border-accent/30" },
};

const ProjectDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData[id || "1"];

  if (!project) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <p className="text-muted-foreground">Proyek tidak ditemukan</p>
        </div>
      </DashboardLayout>
    );
  }

  const statusInfo = statusConfig[project.status];
  const budgetPercentage = (project.budget.used / project.budget.total) * 100;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  };

  return (
    <DashboardLayout>
      <DashboardHeader 
        title={project.name} 
        subtitle={project.location}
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
              <span className="text-sm font-medium">{project.location}</span>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Timeline</span>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">{project.startDate} - {project.dueDate}</p>
            <p className="text-xs text-muted-foreground mt-1">Durasi proyek</p>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Tim</span>
              <Users className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">{project.teamSize} Anggota</p>
            <p className="text-xs text-muted-foreground mt-1">PM: {project.manager}</p>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Budget</span>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">
              {formatCurrency(project.budget.used)} / {formatCurrency(project.budget.total)}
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
          <p className="text-sm text-muted-foreground mt-3">{project.description}</p>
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
