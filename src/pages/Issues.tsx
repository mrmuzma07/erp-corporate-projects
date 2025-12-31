import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { CriticalIssueCard } from "@/components/dashboard/CriticalIssueCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter, AlertTriangle, Clock, CheckCircle } from "lucide-react";

const issues = {
  open: [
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
      id: "3",
      title: "Kekurangan Tenaga Kerja",
      projectName: "Renovasi Gedung Perkantoran Jakarta",
      reportedBy: "Andi Wijaya",
      reportedAt: "2 hari lalu",
      urgency: "medium" as const,
      status: "open" as const,
      description: "10 pekerja mengundurkan diri minggu lalu. Perlu rekrutmen segera untuk memenuhi target timeline proyek.",
    },
    {
      id: "4",
      title: "Masalah Kualitas Beton",
      projectName: "Pembangunan Pelabuhan Makassar",
      reportedBy: "Rudi Hartono",
      reportedAt: "3 hari lalu",
      urgency: "high" as const,
      status: "open" as const,
      description: "Hasil uji beton tidak memenuhi standar kekuatan yang ditentukan. Perlu investigasi lebih lanjut terhadap mix design.",
    },
  ],
  inProgress: [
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
      id: "5",
      title: "Konflik Lahan dengan Warga",
      projectName: "Pembangunan PLTA Kalimantan",
      reportedBy: "Hendra Gunawan",
      reportedAt: "1 minggu lalu",
      urgency: "high" as const,
      status: "in-progress" as const,
      description: "Warga sekitar proyek menolak pembebasan lahan. Tim legal sedang melakukan negosiasi ulang.",
    },
  ],
  resolved: [
    {
      id: "6",
      title: "Kerusakan Alat Berat",
      projectName: "Konstruksi Bandara Internasional Bali",
      reportedBy: "Siti Rahayu",
      reportedAt: "2 minggu lalu",
      urgency: "low" as const,
      status: "resolved" as const,
      description: "Excavator mengalami kerusakan mesin. Sudah diperbaiki dan kembali beroperasi normal.",
    },
  ],
};

const IssuesPage = () => {
  return (
    <DashboardLayout>
      <DashboardHeader title="Issues" subtitle="Kelola kendala dan masalah proyek" />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid gap-4 md:grid-cols-3"
        >
          <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-danger/10">
              <AlertTriangle className="h-6 w-6 text-danger" />
            </div>
            <div>
              <p className="text-2xl font-bold">{issues.open.length}</p>
              <p className="text-sm text-muted-foreground">Open Issues</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
              <Clock className="h-6 w-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{issues.inProgress.length}</p>
              <p className="text-sm text-muted-foreground">In Progress</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
              <CheckCircle className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{issues.resolved.length}</p>
              <p className="text-sm text-muted-foreground">Resolved</p>
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex flex-wrap items-center gap-4"
        >
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" placeholder="Cari issue..." className="pl-9" />
          </div>

          <Select defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Proyek" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Proyek</SelectItem>
              <SelectItem value="tol">Jalan Tol Semarang-Solo</SelectItem>
              <SelectItem value="gedung">Gedung Perkantoran Jakarta</SelectItem>
              <SelectItem value="jembatan">Jembatan Surabaya</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Urgency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </motion.div>

        {/* Issues Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Tabs defaultValue="open">
            <TabsList className="bg-muted/50 mb-4">
              <TabsTrigger value="open" className="gap-2">
                Open
                <Badge className="h-5 bg-danger text-danger-foreground text-xs">
                  {issues.open.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="in-progress" className="gap-2">
                In Progress
                <Badge className="h-5 bg-warning text-warning-foreground text-xs">
                  {issues.inProgress.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="resolved" className="gap-2">
                Resolved
                <Badge className="h-5 bg-success text-success-foreground text-xs">
                  {issues.resolved.length}
                </Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="open" className="mt-0">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {issues.open.map((issue, index) => (
                  <CriticalIssueCard key={issue.id} issue={issue} delay={index} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="in-progress" className="mt-0">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {issues.inProgress.map((issue, index) => (
                  <CriticalIssueCard key={issue.id} issue={issue} delay={index} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="resolved" className="mt-0">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {issues.resolved.map((issue, index) => (
                  <CriticalIssueCard key={issue.id} issue={issue} delay={index} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default IssuesPage;
