import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MoreVertical,
  FolderKanban,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { TeamMember } from "@/pages/Team";

interface TeamMemberTableProps {
  members: TeamMember[];
  onAssignProject: (member: TeamMember) => void;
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

export function TeamMemberTable({
  members,
  onAssignProject,
  projects,
}: TeamMemberTableProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="rounded-xl border bg-card shadow-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[280px]">Anggota</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Kontak</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Proyek</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member, index) => {
            const statusInfo = statusConfig[member.status];
            const assignedProjectNames = projects
              .filter((p) => member.assignedProjects.includes(p.id))
              .map((p) => p.name);

            return (
              <motion.tr
                key={member.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                className="group"
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                      {getInitials(member.name)}
                    </div>
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {member.role}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="text-xs">
                    <Building2 className="mr-1 h-3 w-3" />
                    {member.department}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      <span className="truncate max-w-[180px]">
                        {member.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      <span>{member.phone}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn("text-xs", statusInfo.className)}
                  >
                    {statusInfo.label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1 max-w-[200px]">
                    {assignedProjectNames.length > 0 ? (
                      <>
                        {assignedProjectNames.slice(0, 1).map((name, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="text-xs truncate max-w-[150px]"
                          >
                            {name.length > 18 ? `${name.slice(0, 18)}...` : name}
                          </Badge>
                        ))}
                        {assignedProjectNames.length > 1 && (
                          <Badge variant="outline" className="text-xs">
                            +{assignedProjectNames.length - 1}
                          </Badge>
                        )}
                      </>
                    ) : (
                      <span className="text-xs text-muted-foreground italic">
                        Belum ada
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => onAssignProject(member)}>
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
                </TableCell>
              </motion.tr>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
