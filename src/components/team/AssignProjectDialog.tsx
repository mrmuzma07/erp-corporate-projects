import { useState, useEffect } from "react";
import { FolderKanban, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import type { TeamMember } from "@/pages/Team";
import { useToast } from "@/hooks/use-toast";

interface AssignProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member: TeamMember | null;
  projects: { id: string; name: string }[];
  onUpdateAssignments: (memberId: string, projectIds: string[]) => void;
}

export function AssignProjectDialog({
  open,
  onOpenChange,
  member,
  projects,
  onUpdateAssignments,
}: AssignProjectDialogProps) {
  const { toast } = useToast();
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);

  useEffect(() => {
    if (member) {
      setSelectedProjects(member.assignedProjects);
    }
  }, [member]);

  const handleToggleProject = (projectId: string) => {
    setSelectedProjects((prev) =>
      prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId]
    );
  };

  const handleSave = () => {
    if (member) {
      onUpdateAssignments(member.id, selectedProjects);
      onOpenChange(false);
      toast({
        title: "Berhasil",
        description: `Assignment proyek untuk ${member.name} telah diperbarui`,
      });
    }
  };

  if (!member) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FolderKanban className="h-5 w-5 text-primary" />
            Assign Proyek
          </DialogTitle>
          <DialogDescription>
            Kelola assignment proyek untuk{" "}
            <span className="font-medium text-foreground">{member.name}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-muted-foreground">Pilih proyek:</p>
            <Badge variant="secondary">
              {selectedProjects.length} dipilih
            </Badge>
          </div>

          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
            {projects.map((project) => {
              const isSelected = selectedProjects.includes(project.id);
              return (
                <div
                  key={project.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-primary/5 border-primary/30"
                      : "hover:bg-muted/50"
                  }`}
                  onClick={() => handleToggleProject(project.id)}
                >
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={() => handleToggleProject(project.id)}
                    className="pointer-events-none"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{project.name}</p>
                  </div>
                  {isSelected && (
                    <Check className="h-4 w-4 text-primary shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Batal
          </Button>
          <Button onClick={handleSave} className="gradient-accent text-white">
            Simpan Perubahan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
