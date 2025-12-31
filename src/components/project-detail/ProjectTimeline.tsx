import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  AlertCircle,
  FileText,
  Hammer,
  Flag
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TimelineItem {
  id: string;
  title: string;
  description: string;
  date: string;
  status: "completed" | "in-progress" | "pending" | "delayed";
  type: "milestone" | "task" | "report";
}

const timelineData: TimelineItem[] = [
  {
    id: "1",
    title: "Kick-off Meeting",
    description: "Rapat awal proyek dengan seluruh stakeholder",
    date: "15 Jan 2024",
    status: "completed",
    type: "milestone",
  },
  {
    id: "2",
    title: "Survey & Pengukuran Lahan",
    description: "Pengukuran topografi dan survey geoteknik",
    date: "20 Jan - 15 Feb 2024",
    status: "completed",
    type: "task",
  },
  {
    id: "3",
    title: "Laporan Survey Selesai",
    description: "Dokumen hasil survey disetujui oleh manajemen",
    date: "20 Feb 2024",
    status: "completed",
    type: "report",
  },
  {
    id: "4",
    title: "Pekerjaan Pondasi",
    description: "Pembangunan pondasi dan struktur bawah tanah",
    date: "1 Mar - 30 Apr 2024",
    status: "completed",
    type: "task",
  },
  {
    id: "5",
    title: "Milestone: Struktur 50%",
    description: "Target penyelesaian struktur setengah jadi tercapai",
    date: "15 Mei 2024",
    status: "completed",
    type: "milestone",
  },
  {
    id: "6",
    title: "Pekerjaan Struktur Utama",
    description: "Pembangunan kolom, balok, dan pelat lantai",
    date: "1 Mei - 31 Agt 2024",
    status: "in-progress",
    type: "task",
  },
  {
    id: "7",
    title: "Laporan Progress Bulanan",
    description: "Laporan progress periode Agustus 2024",
    date: "31 Agt 2024",
    status: "in-progress",
    type: "report",
  },
  {
    id: "8",
    title: "Instalasi MEP",
    description: "Pemasangan sistem mekanikal, elektrikal, dan plumbing",
    date: "1 Sep - 30 Nov 2024",
    status: "pending",
    type: "task",
  },
  {
    id: "9",
    title: "Finishing Interior",
    description: "Pekerjaan finishing dan interior gedung",
    date: "1 Des 2024 - 28 Feb 2025",
    status: "pending",
    type: "task",
  },
  {
    id: "10",
    title: "Milestone: Serah Terima",
    description: "Handover proyek ke klien",
    date: "Mar 2026",
    status: "pending",
    type: "milestone",
  },
];

const statusConfig = {
  "completed": { 
    icon: CheckCircle2, 
    color: "text-success", 
    bgColor: "bg-success/10",
    lineColor: "bg-success"
  },
  "in-progress": { 
    icon: Clock, 
    color: "text-primary", 
    bgColor: "bg-primary/10",
    lineColor: "bg-primary"
  },
  "pending": { 
    icon: Circle, 
    color: "text-muted-foreground", 
    bgColor: "bg-muted",
    lineColor: "bg-border"
  },
  "delayed": { 
    icon: AlertCircle, 
    color: "text-danger", 
    bgColor: "bg-danger/10",
    lineColor: "bg-danger"
  },
};

const typeIcons = {
  "milestone": Flag,
  "task": Hammer,
  "report": FileText,
};

interface ProjectTimelineProps {
  projectId: string;
}

export function ProjectTimeline({ projectId }: ProjectTimelineProps) {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-card">
      <h3 className="font-semibold text-lg mb-6">Timeline Proyek</h3>
      
      <div className="relative">
        {timelineData.map((item, index) => {
          const StatusIcon = statusConfig[item.status].icon;
          const TypeIcon = typeIcons[item.type];
          const isLast = index === timelineData.length - 1;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="relative flex gap-4 pb-8"
            >
              {/* Timeline line */}
              {!isLast && (
                <div 
                  className={cn(
                    "absolute left-[19px] top-10 w-0.5 h-[calc(100%-24px)]",
                    statusConfig[item.status].lineColor
                  )}
                />
              )}

              {/* Icon */}
              <div className={cn(
                "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                statusConfig[item.status].bgColor
              )}>
                <StatusIcon className={cn("h-5 w-5", statusConfig[item.status].color)} />
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <div className="flex items-center gap-2 mb-1">
                  <TypeIcon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    {item.type === "milestone" ? "Milestone" : item.type === "task" ? "Pekerjaan" : "Laporan"}
                  </span>
                </div>
                <h4 className="font-medium text-foreground">{item.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                <p className="text-xs text-muted-foreground mt-2">{item.date}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
