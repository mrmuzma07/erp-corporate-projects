import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MoreVertical,
  FolderKanban,
  Calendar,
  Building2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { TeamMember } from "@/pages/Team";

interface TeamMemberCardProps {
  member: TeamMember;
  delay?: number;
  onAssignProject: () => void;
  projects: { id: string; name: string }[];
}

const statusConfig = {
  active: {
    label: "Active",
    className: "bg-success/15 text-success border-success/30",
  },
  "on-leave": {
    label: "On Leave",
    className: "bg-warning/15 text-warning border-warning/30",
  },
  inactive: {
    label: "Inactive",
    className: "bg-danger/15 text-danger border-danger/30",
  },
};

export function TeamMemberCard({
  member,
  delay = 0,
  onAssignProject,
  projects,
}: TeamMemberCardProps) {
  const statusInfo = statusConfig[member.status];
  const assignedProjectNames = projects
    .filter((p) => member.assignedProjects.includes(p.id))
    .map((p) => p.name);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay * 0.05 }}
      className="group relative overflow-hidden rounded-xl border bg-card p-5 shadow-card transition-all duration-300 hover:shadow-lg"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
            {getInitials(member.name)}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{member.name}</h3>
            <p className="text-sm text-muted-foreground">{member.role}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={onAssignProject}>
              <FolderKanban className="mr-2 h-4 w-4" />
              Assign ke Proyek
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Mail className="mr-2 h-4 w-4" />
              Kirim Email
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-danger">
              Hapus Anggota
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className={cn("text-xs", statusInfo.className)}>
            {statusInfo.label}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            <Building2 className="mr-1 h-3 w-3" />
            {member.department}
          </Badge>
        </div>

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5" />
            <span className="truncate">{member.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5" />
            <span>{member.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5" />
            <span>Bergabung {member.joinDate}</span>
          </div>
        </div>

        <div className="pt-3 border-t">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">
              Proyek Assigned
            </span>
            <Badge variant="secondary" className="text-xs">
              {member.assignedProjects.length}
            </Badge>
          </div>
          {assignedProjectNames.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {assignedProjectNames.slice(0, 2).map((name, idx) => (
                <Badge
                  key={idx}
                  variant="outline"
                  className="text-xs truncate max-w-[140px]"
                >
                  {name.length > 20 ? `${name.slice(0, 20)}...` : name}
                </Badge>
              ))}
              {assignedProjectNames.length > 2 && (
                <Badge variant="outline" className="text-xs">
                  +{assignedProjectNames.length - 2} lainnya
                </Badge>
              )}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground italic">
              Belum ada proyek
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t">
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={onAssignProject}
        >
          <FolderKanban className="mr-2 h-4 w-4" />
          Kelola Assignment
        </Button>
      </div>
    </motion.div>
  );
}
