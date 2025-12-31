import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Calendar, Users, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    location: string;
    progress: number;
    status: "on-track" | "at-risk" | "delayed" | "completed";
    budget: {
      used: number;
      total: number;
    };
    teamSize: number;
    dueDate: string;
  };
  delay?: number;
}

const statusConfig = {
  "on-track": { label: "On Track", className: "bg-success/15 text-success border-success/30" },
  "at-risk": { label: "At Risk", className: "bg-warning/15 text-warning border-warning/30" },
  "delayed": { label: "Delayed", className: "bg-danger/15 text-danger border-danger/30" },
  "completed": { label: "Completed", className: "bg-accent/15 text-accent border-accent/30" },
};

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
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
    <Link to={`/projects/${project.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: delay * 0.1 }}
        className="group relative overflow-hidden rounded-xl border bg-card p-5 shadow-card transition-all duration-300 hover:shadow-lg cursor-pointer"
      >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <h3 className="font-semibold text-foreground truncate">{project.name}</h3>
            <Badge variant="outline" className={cn("text-xs", statusInfo.className)}>
              {statusInfo.label}
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {project.location}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {project.teamSize}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {project.dueDate}
            </span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-2" />
        </div>

        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Budget</span>
            <span className="font-medium">
              {formatCurrency(project.budget.used)} / {formatCurrency(project.budget.total)}
            </span>
          </div>
          <Progress 
            value={budgetPercentage} 
            className={cn(
              "h-2",
              budgetPercentage > 90 && "[&>div]:bg-danger",
              budgetPercentage > 75 && budgetPercentage <= 90 && "[&>div]:bg-warning"
            )} 
          />
        </div>
      </div>
    </motion.div>
    </Link>
  );
}
