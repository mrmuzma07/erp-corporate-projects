import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { PendingReportCard } from "@/components/dashboard/PendingReportCard";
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
import { Search, Download, Filter, CheckCircle, XCircle, Clock } from "lucide-react";

const reports = {
  pending: [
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
  ],
  approved: [
    {
      id: "4",
      projectName: "Pembangunan Pelabuhan Makassar",
      submittedBy: "Rudi Hartono",
      submittedAt: "Kemarin",
      shift: "Pagi" as const,
      hasIssue: false,
      location: "Dermaga A",
    },
    {
      id: "5",
      projectName: "Konstruksi Bandara Internasional Bali",
      submittedBy: "Siti Rahayu",
      submittedAt: "Kemarin",
      shift: "Siang" as const,
      hasIssue: false,
      location: "Terminal 2",
    },
  ],
  rejected: [
    {
      id: "6",
      projectName: "Pembangunan PLTA Kalimantan",
      submittedBy: "Hendra Gunawan",
      submittedAt: "2 hari lalu",
      shift: "Malam" as const,
      hasIssue: true,
      urgency: "low" as const,
      location: "Area Generator",
    },
  ],
};

const ReportsPage = () => {
  const [activeTab, setActiveTab] = useState("pending");

  return (
    <DashboardLayout>
      <DashboardHeader title="Reports" subtitle="Review dan kelola laporan harian" />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid gap-4 md:grid-cols-3"
        >
          <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
              <Clock className="h-6 w-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{reports.pending.length}</p>
              <p className="text-sm text-muted-foreground">Pending Review</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
              <CheckCircle className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{reports.approved.length}</p>
              <p className="text-sm text-muted-foreground">Approved Today</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-danger/10">
              <XCircle className="h-6 w-6 text-danger" />
            </div>
            <div>
              <p className="text-2xl font-bold">{reports.rejected.length}</p>
              <p className="text-sm text-muted-foreground">Rejected</p>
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
            <Input type="search" placeholder="Cari laporan..." className="pl-9" />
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
              <SelectValue placeholder="Shift" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Shift</SelectItem>
              <SelectItem value="pagi">Pagi</SelectItem>
              <SelectItem value="siang">Siang</SelectItem>
              <SelectItem value="malam">Malam</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>

          <Button variant="outline" className="ml-auto">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </motion.div>

        {/* Reports List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-muted/50 mb-4">
              <TabsTrigger value="pending" className="gap-2">
                Pending
                <Badge className="h-5 bg-warning text-warning-foreground text-xs">
                  {reports.pending.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="approved" className="gap-2">
                Approved
                <Badge className="h-5 bg-success text-success-foreground text-xs">
                  {reports.approved.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="rejected" className="gap-2">
                Rejected
                <Badge className="h-5 bg-danger text-danger-foreground text-xs">
                  {reports.rejected.length}
                </Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="mt-0 space-y-3">
              {reports.pending.map((report, index) => (
                <PendingReportCard key={report.id} report={report} delay={index} />
              ))}
            </TabsContent>

            <TabsContent value="approved" className="mt-0 space-y-3">
              {reports.approved.map((report, index) => (
                <PendingReportCard key={report.id} report={report} delay={index} />
              ))}
            </TabsContent>

            <TabsContent value="rejected" className="mt-0 space-y-3">
              {reports.rejected.map((report, index) => (
                <PendingReportCard key={report.id} report={report} delay={index} />
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default ReportsPage;
