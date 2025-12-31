import { motion } from "framer-motion";
import { Clock, MapPin, User, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface PendingReportCardProps {
  report: {
    id: string;
    projectName: string;
    submittedBy: string;
    submittedAt: string;
    shift: "Pagi" | "Siang" | "Malam";
    hasIssue: boolean;
    urgency?: "low" | "medium" | "high";
    location: string;
  };
  delay?: number;
  onApprove?: () => void;
  onReject?: () => void;
}

const urgencyConfig = {
  low: { label: "Low", className: "bg-info/15 text-info border-info/30" },
  medium: { label: "Medium", className: "bg-warning/15 text-warning border-warning/30" },
  high: { label: "High", className: "bg-danger/15 text-danger border-danger/30" },
};

export function PendingReportCard({ report, delay = 0, onApprove, onReject }: PendingReportCardProps) {
  const initials = report.submittedBy
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: delay * 0.05 }}
      className={cn(
        "group flex items-center gap-4 rounded-lg border bg-card p-4 transition-all duration-200 hover:shadow-md",
        report.hasIssue && "border-l-4 border-l-warning"
      )}
    >
      <Avatar className="h-10 w-10">
        <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
          {initials}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-medium text-foreground truncate">{report.projectName}</h4>
          {report.hasIssue && (
            <Badge variant="outline" className={cn("text-xs", report.urgency && urgencyConfig[report.urgency].className)}>
              <AlertTriangle className="h-3 w-3 mr-1" />
              {report.urgency && urgencyConfig[report.urgency].label}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {report.submittedBy}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {report.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {report.submittedAt}
          </span>
          <Badge variant="secondary" className="text-xs">
            Shift {report.shift}
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          size="sm"
          variant="outline"
          className="h-8 px-3 text-success hover:text-success hover:bg-success/10 hover:border-success/30"
          onClick={onApprove}
        >
          <CheckCircle className="h-4 w-4 mr-1" />
          Approve
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-8 px-3 text-danger hover:text-danger hover:bg-danger/10 hover:border-danger/30"
          onClick={onReject}
        >
          <XCircle className="h-4 w-4 mr-1" />
          Reject
        </Button>
      </div>
    </motion.div>
  );
}
