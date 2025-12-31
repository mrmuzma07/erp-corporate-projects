import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Plus, Filter, Grid, List } from "lucide-react";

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
  {
    id: "5",
    name: "Konstruksi Bandara Internasional Bali",
    location: "Bali",
    progress: 60,
    status: "on-track" as const,
    budget: { used: 1200000000000, total: 2000000000000 },
    teamSize: 120,
    dueDate: "Dec 2026",
  },
  {
    id: "6",
    name: "Pembangunan PLTA Kalimantan",
    location: "Kalimantan Timur",
    progress: 25,
    status: "on-track" as const,
    budget: { used: 500000000000, total: 1500000000000 },
    teamSize: 85,
    dueDate: "Jun 2027",
  },
];

const ProjectsPage = () => {
  return (
    <DashboardLayout>
      <DashboardHeader title="Projects" subtitle="Kelola semua proyek perusahaan" />

      <div className="p-6 space-y-6">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-wrap items-center gap-4"
        >
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Cari proyek..."
              className="pl-9"
            />
          </div>

          <Select defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="on-track">On Track</SelectItem>
              <SelectItem value="at-risk">At Risk</SelectItem>
              <SelectItem value="delayed">Delayed</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Lokasi</SelectItem>
              <SelectItem value="jakarta">Jakarta</SelectItem>
              <SelectItem value="jawa-tengah">Jawa Tengah</SelectItem>
              <SelectItem value="jawa-timur">Jawa Timur</SelectItem>
              <SelectItem value="sulawesi">Sulawesi</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>

          <div className="flex items-center border rounded-lg p-1">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Grid className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <List className="h-4 w-4" />
            </Button>
          </div>

          <Button className="ml-auto gradient-accent text-white">
            <Plus className="h-4 w-4 mr-2" />
            Tambah Proyek
          </Button>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProjectsPage;
