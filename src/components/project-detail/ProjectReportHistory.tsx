import { motion } from "framer-motion";
import { 
  FileText, 
  Download, 
  Eye, 
  CheckCircle, 
  Clock, 
  XCircle,
  User,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface Report {
  id: string;
  title: string;
  type: "daily" | "weekly" | "monthly" | "incident";
  date: string;
  submittedBy: string;
  status: "approved" | "pending" | "rejected";
  approvedBy?: string;
  approvedAt?: string;
  notes?: string;
}

const reportsData: Report[] = [
  {
    id: "1",
    title: "Laporan Harian - 30 Agustus 2024",
    type: "daily",
    date: "30 Agt 2024",
    submittedBy: "Ahmad Fauzi",
    status: "approved",
    approvedBy: "Ir. Budi Santoso",
    approvedAt: "30 Agt 2024, 18:30",
  },
  {
    id: "2",
    title: "Laporan Mingguan - Minggu 35",
    type: "weekly",
    date: "30 Agt 2024",
    submittedBy: "Dewi Kusuma",
    status: "pending",
  },
  {
    id: "3",
    title: "Laporan Harian - 29 Agustus 2024",
    type: "daily",
    date: "29 Agt 2024",
    submittedBy: "Ahmad Fauzi",
    status: "approved",
    approvedBy: "Ir. Budi Santoso",
    approvedAt: "29 Agt 2024, 17:45",
  },
  {
    id: "4",
    title: "Laporan Incident - Keterlambatan Material",
    type: "incident",
    date: "28 Agt 2024",
    submittedBy: "Rudi Hartono",
    status: "approved",
    approvedBy: "Ir. Budi Santoso",
    approvedAt: "28 Agt 2024, 15:00",
    notes: "Material besi terlambat 2 hari karena kendala logistik",
  },
  {
    id: "5",
    title: "Laporan Bulanan - Juli 2024",
    type: "monthly",
    date: "31 Jul 2024",
    submittedBy: "Dewi Kusuma",
    status: "approved",
    approvedBy: "Direktur Operasional",
    approvedAt: "2 Agt 2024, 10:00",
  },
  {
    id: "6",
    title: "Laporan Harian - 28 Agustus 2024",
    type: "daily",
    date: "28 Agt 2024",
    submittedBy: "Ahmad Fauzi",
    status: "rejected",
    notes: "Dokumen pendukung tidak lengkap",
  },
  {
    id: "7",
    title: "Laporan Mingguan - Minggu 34",
    type: "weekly",
    date: "23 Agt 2024",
    submittedBy: "Dewi Kusuma",
    status: "approved",
    approvedBy: "Ir. Budi Santoso",
    approvedAt: "24 Agt 2024, 09:15",
  },
  {
    id: "8",
    title: "Laporan Mingguan - Minggu 33",
    type: "weekly",
    date: "16 Agt 2024",
    submittedBy: "Dewi Kusuma",
    status: "approved",
    approvedBy: "Ir. Budi Santoso",
    approvedAt: "17 Agt 2024, 11:30",
  },
];

const statusConfig = {
  "approved": { 
    label: "Approved", 
    icon: CheckCircle,
    className: "bg-success/15 text-success border-success/30" 
  },
  "pending": { 
    label: "Pending", 
    icon: Clock,
    className: "bg-warning/15 text-warning border-warning/30" 
  },
  "rejected": { 
    label: "Rejected", 
    icon: XCircle,
    className: "bg-danger/15 text-danger border-danger/30" 
  },
};

const typeConfig = {
  "daily": { label: "Harian", className: "bg-primary/15 text-primary" },
  "weekly": { label: "Mingguan", className: "bg-accent/15 text-accent" },
  "monthly": { label: "Bulanan", className: "bg-purple-500/15 text-purple-500" },
  "incident": { label: "Incident", className: "bg-danger/15 text-danger" },
};

interface ProjectReportHistoryProps {
  projectId: string;
}

export function ProjectReportHistory({ projectId }: ProjectReportHistoryProps) {
  return (
    <div className="rounded-xl border bg-card shadow-card overflow-hidden">
      <div className="p-6 border-b">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">History Laporan</h3>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="gap-1">
              <CheckCircle className="h-3 w-3 text-success" />
              {reportsData.filter(r => r.status === "approved").length} Approved
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Clock className="h-3 w-3 text-warning" />
              {reportsData.filter(r => r.status === "pending").length} Pending
            </Badge>
          </div>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[40%]">Laporan</TableHead>
            <TableHead>Tipe</TableHead>
            <TableHead>Tanggal</TableHead>
            <TableHead>Submitted By</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reportsData.map((report, index) => {
            const StatusIcon = statusConfig[report.status].icon;
            return (
              <motion.tr
                key={report.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                className="group"
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{report.title}</p>
                      {report.notes && (
                        <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-xs">
                          {report.notes}
                        </p>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className={cn("text-xs", typeConfig[report.type].className)}>
                    {typeConfig[report.type].label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {report.date}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm">
                    <User className="h-3.5 w-3.5 text-muted-foreground" />
                    {report.submittedBy}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("gap-1", statusConfig[report.status].className)}>
                    <StatusIcon className="h-3 w-3" />
                    {statusConfig[report.status].label}
                  </Badge>
                  {report.approvedBy && (
                    <p className="text-xs text-muted-foreground mt-1">
                      by {report.approvedBy}
                    </p>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </motion.tr>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
