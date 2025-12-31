import { motion } from "framer-motion";
import { AlertTriangle, Clock, User, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CriticalIssueCardProps {
  issue: {
    id: string;
    title: string;
    projectName: string;
    reportedBy: string;
    reportedAt: string;
    urgency: "low" | "medium" | "high";
    status: "open" | "in-progress" | "resolved";
    description: string;
  };
  delay?: number;
}

const urgencyConfig = {
  low: { label: "Low", className: "bg-info/15 text-info border-info/30", iconColor: "text-info" },
  medium: { label: "Medium", className: "bg-warning/15 text-warning border-warning/30", iconColor: "text-warning" },
  high: { label: "High", className: "bg-danger/15 text-danger border-danger/30", iconColor: "text-danger" },
};

const statusConfig = {
  open: { label: "Open", className: "bg-danger/10 text-danger" },
  "in-progress": { label: "In Progress", className: "bg-warning/10 text-warning" },
  resolved: { label: "Resolved", className: "bg-success/10 text-success" },
};

export function CriticalIssueCard({ issue, delay = 0 }: CriticalIssueCardProps) {
  const urgencyInfo = urgencyConfig[issue.urgency];
  const statusInfo = statusConfig[issue.status];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: delay * 0.1 }}
      className="group rounded-xl border bg-card p-5 shadow-card transition-all duration-300 hover:shadow-lg"
    >
      <div className="flex items-start gap-3 mb-4">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg bg-danger/10", urgencyInfo.iconColor)}>
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-foreground truncate">{issue.title}</h4>
            <Badge variant="outline" className={cn("text-xs", urgencyInfo.className)}>
              {urgencyInfo.label}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{issue.projectName}</p>
        </div>
        <Badge className={cn("text-xs", statusInfo.className)}>
          {statusInfo.label}
        </Badge>
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{issue.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {issue.reportedBy}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {issue.reportedAt}
          </span>
        </div>
        <Button variant="ghost" size="sm" className="h-8 text-primary">
          View Details
          <ArrowRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </motion.div>
  );
}
