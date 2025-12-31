import { useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Plus, Filter, Grid, List } from "lucide-react";
import { TeamMemberCard } from "@/components/team/TeamMemberCard";
import { TeamMemberTable } from "@/components/team/TeamMemberTable";
import { AddMemberDialog } from "@/components/team/AddMemberDialog";
import { AssignProjectDialog } from "@/components/team/AssignProjectDialog";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  phone: string;
  avatar?: string;
  status: "active" | "on-leave" | "inactive";
  assignedProjects: string[];
  joinDate: string;
}

export const teamMembersData: TeamMember[] = [
  {
    id: "1",
    name: "Ir. Budi Santoso",
    email: "budi.santoso@company.com",
    role: "Project Manager",
    department: "Engineering",
    phone: "+62 812-3456-7890",
    status: "active",
    assignedProjects: ["1", "4"],
    joinDate: "Jan 2020",
  },
  {
    id: "2",
    name: "Dewi Kusuma, ST",
    email: "dewi.kusuma@company.com",
    role: "Site Engineer",
    department: "Engineering",
    phone: "+62 813-4567-8901",
    status: "active",
    assignedProjects: ["1", "2"],
    joinDate: "Mar 2021",
  },
  {
    id: "3",
    name: "Ahmad Fauzi",
    email: "ahmad.fauzi@company.com",
    role: "QC Inspector",
    department: "Quality Control",
    phone: "+62 814-5678-9012",
    status: "active",
    assignedProjects: ["1", "3"],
    joinDate: "Jun 2021",
  },
  {
    id: "4",
    name: "Rudi Hartono",
    email: "rudi.hartono@company.com",
    role: "Supervisor Lapangan",
    department: "Operations",
    phone: "+62 815-6789-0123",
    status: "active",
    assignedProjects: ["2", "3"],
    joinDate: "Sep 2020",
  },
  {
    id: "5",
    name: "Siti Nurhaliza",
    email: "siti.nurhaliza@company.com",
    role: "Admin Proyek",
    department: "Administration",
    phone: "+62 816-7890-1234",
    status: "on-leave",
    assignedProjects: ["1"],
    joinDate: "Feb 2022",
  },
  {
    id: "6",
    name: "Bambang Wijaya",
    email: "bambang.wijaya@company.com",
    role: "K3 Officer",
    department: "Safety",
    phone: "+62 817-8901-2345",
    status: "active",
    assignedProjects: ["1", "2", "4"],
    joinDate: "Apr 2021",
  },
  {
    id: "7",
    name: "Andi Pratama, ST",
    email: "andi.pratama@company.com",
    role: "Project Manager",
    department: "Engineering",
    phone: "+62 818-9012-3456",
    status: "active",
    assignedProjects: ["4", "5"],
    joinDate: "Jan 2019",
  },
  {
    id: "8",
    name: "Hendra Kurniawan, MT",
    email: "hendra.kurniawan@company.com",
    role: "Project Manager",
    department: "Engineering",
    phone: "+62 819-0123-4567",
    status: "active",
    assignedProjects: ["6"],
    joinDate: "Jul 2018",
  },
  {
    id: "9",
    name: "I Made Wijaya, ST",
    email: "made.wijaya@company.com",
    role: "Project Manager",
    department: "Engineering",
    phone: "+62 820-1234-5678",
    status: "active",
    assignedProjects: ["5"],
    joinDate: "Oct 2019",
  },
  {
    id: "10",
    name: "Putri Indah",
    email: "putri.indah@company.com",
    role: "Document Controller",
    department: "Administration",
    phone: "+62 821-2345-6789",
    status: "inactive",
    assignedProjects: [],
    joinDate: "May 2022",
  },
];

const projectsForAssignment = [
  { id: "1", name: "Pembangunan Jalan Tol Semarang-Solo" },
  { id: "2", name: "Renovasi Gedung Perkantoran Jakarta" },
  { id: "3", name: "Konstruksi Jembatan Surabaya" },
  { id: "4", name: "Pembangunan Pelabuhan Makassar" },
  { id: "5", name: "Konstruksi Bandara Internasional Bali" },
  { id: "6", name: "Pembangunan PLTA Kalimantan" },
];

const TeamPage = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [members, setMembers] = useState<TeamMember[]>(teamMembersData);

  const departments = Array.from(new Set(members.map((m) => m.department)));

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment =
      departmentFilter === "all" || member.department === departmentFilter;
    const matchesStatus =
      statusFilter === "all" || member.status === statusFilter;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const handleAssignProject = (member: TeamMember) => {
    setSelectedMember(member);
    setIsAssignDialogOpen(true);
  };

  const handleUpdateAssignments = (memberId: string, projectIds: string[]) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === memberId ? { ...m, assignedProjects: projectIds } : m
      )
    );
  };

  return (
    <DashboardLayout>
      <DashboardHeader
        title="Team Management"
        subtitle="Kelola anggota tim dan assignment proyek"
      />

      <div className="p-6 space-y-6">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-wrap items-center gap-4"
        >
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Cari anggota tim..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Department</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="on-leave">On Leave</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>

          <div className="flex items-center border rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>

          <Button
            className="ml-auto gradient-accent text-white"
            onClick={() => setIsAddDialogOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Tambah Anggota
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="grid gap-4 md:grid-cols-4"
        >
          <div className="rounded-xl border bg-card p-4 shadow-card">
            <p className="text-sm text-muted-foreground">Total Anggota</p>
            <p className="text-2xl font-bold text-primary">{members.length}</p>
          </div>
          <div className="rounded-xl border bg-card p-4 shadow-card">
            <p className="text-sm text-muted-foreground">Active</p>
            <p className="text-2xl font-bold text-success">
              {members.filter((m) => m.status === "active").length}
            </p>
          </div>
          <div className="rounded-xl border bg-card p-4 shadow-card">
            <p className="text-sm text-muted-foreground">On Leave</p>
            <p className="text-2xl font-bold text-warning">
              {members.filter((m) => m.status === "on-leave").length}
            </p>
          </div>
          <div className="rounded-xl border bg-card p-4 shadow-card">
            <p className="text-sm text-muted-foreground">Inactive</p>
            <p className="text-2xl font-bold text-danger">
              {members.filter((m) => m.status === "inactive").length}
            </p>
          </div>
        </motion.div>

        {/* Team Members */}
        {viewMode === "grid" ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredMembers.map((member, index) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                delay={index}
                onAssignProject={() => handleAssignProject(member)}
                projects={projectsForAssignment}
              />
            ))}
          </div>
        ) : (
          <TeamMemberTable
            members={filteredMembers}
            onAssignProject={handleAssignProject}
            projects={projectsForAssignment}
          />
        )}

        {filteredMembers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              Tidak ada anggota tim yang ditemukan
            </p>
          </div>
        )}
      </div>

      <AddMemberDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddMember={(member) => setMembers((prev) => [...prev, member])}
      />

      <AssignProjectDialog
        open={isAssignDialogOpen}
        onOpenChange={setIsAssignDialogOpen}
        member={selectedMember}
        projects={projectsForAssignment}
        onUpdateAssignments={handleUpdateAssignments}
      />
    </DashboardLayout>
  );
};

export default TeamPage;
