import { useState } from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { motion } from "framer-motion";
import {
  CalendarIcon,
  Filter,
  Download,
  Search,
  Clock,
  User,
  FileText,
  Settings,
  Trash2,
  Edit,
  Plus,
  Eye,
  LogIn,
  LogOut,
  Shield,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface AuditLogEntry {
  id: string;
  timestamp: Date;
  user: {
    name: string;
    role: string;
    avatar?: string;
  };
  action: string;
  actionType: "create" | "update" | "delete" | "view" | "login" | "logout" | "approve" | "reject";
  resource: string;
  resourceId: string;
  details: string;
  ipAddress: string;
}

const mockAuditLogs: AuditLogEntry[] = [
  {
    id: "1",
    timestamp: new Date("2024-01-15T09:30:00"),
    user: { name: "Ahmad Direktur", role: "Director" },
    action: "Approved Report",
    actionType: "approve",
    resource: "Weekly Report",
    resourceId: "RPT-001",
    details: "Approved weekly report for Proyek Gedung A",
    ipAddress: "192.168.1.100",
  },
  {
    id: "2",
    timestamp: new Date("2024-01-15T09:15:00"),
    user: { name: "Budi Manager", role: "Project Manager" },
    action: "Created Report",
    actionType: "create",
    resource: "Weekly Report",
    resourceId: "RPT-002",
    details: "Created new weekly report for Proyek Jembatan B",
    ipAddress: "192.168.1.101",
  },
  {
    id: "3",
    timestamp: new Date("2024-01-15T08:45:00"),
    user: { name: "Siti Admin", role: "Administrator" },
    action: "Updated Project",
    actionType: "update",
    resource: "Project",
    resourceId: "PRJ-003",
    details: "Updated budget allocation for Proyek Tol C",
    ipAddress: "192.168.1.102",
  },
  {
    id: "4",
    timestamp: new Date("2024-01-14T17:30:00"),
    user: { name: "Dewi Supervisor", role: "Supervisor" },
    action: "Uploaded Photos",
    actionType: "create",
    resource: "Documentation",
    resourceId: "DOC-015",
    details: "Uploaded 12 progress photos for Proyek Gedung A",
    ipAddress: "192.168.1.103",
  },
  {
    id: "5",
    timestamp: new Date("2024-01-14T16:00:00"),
    user: { name: "Ahmad Direktur", role: "Director" },
    action: "Rejected Report",
    actionType: "reject",
    resource: "Monthly Report",
    resourceId: "RPT-003",
    details: "Rejected monthly report - missing financial details",
    ipAddress: "192.168.1.100",
  },
  {
    id: "6",
    timestamp: new Date("2024-01-14T14:20:00"),
    user: { name: "Eko Engineer", role: "Site Engineer" },
    action: "Viewed Report",
    actionType: "view",
    resource: "Weekly Report",
    resourceId: "RPT-001",
    details: "Viewed weekly report for Proyek Gedung A",
    ipAddress: "192.168.1.104",
  },
  {
    id: "7",
    timestamp: new Date("2024-01-14T09:00:00"),
    user: { name: "Budi Manager", role: "Project Manager" },
    action: "User Login",
    actionType: "login",
    resource: "System",
    resourceId: "SYS-001",
    details: "Successful login from Chrome browser",
    ipAddress: "192.168.1.101",
  },
  {
    id: "8",
    timestamp: new Date("2024-01-13T18:00:00"),
    user: { name: "Siti Admin", role: "Administrator" },
    action: "Deleted Issue",
    actionType: "delete",
    resource: "Issue",
    resourceId: "ISS-007",
    details: "Deleted resolved issue - Material delivery delay",
    ipAddress: "192.168.1.102",
  },
  {
    id: "9",
    timestamp: new Date("2024-01-13T15:30:00"),
    user: { name: "Dewi Supervisor", role: "Supervisor" },
    action: "User Logout",
    actionType: "logout",
    resource: "System",
    resourceId: "SYS-001",
    details: "User logged out",
    ipAddress: "192.168.1.103",
  },
  {
    id: "10",
    timestamp: new Date("2024-01-13T11:00:00"),
    user: { name: "Ahmad Direktur", role: "Director" },
    action: "Updated Settings",
    actionType: "update",
    resource: "Settings",
    resourceId: "SET-001",
    details: "Updated notification preferences",
    ipAddress: "192.168.1.100",
  },
];

const users = [
  "All Users",
  "Ahmad Direktur",
  "Budi Manager",
  "Siti Admin",
  "Dewi Supervisor",
  "Eko Engineer",
];

const actionTypes = [
  { value: "all", label: "All Actions" },
  { value: "create", label: "Create" },
  { value: "update", label: "Update" },
  { value: "delete", label: "Delete" },
  { value: "view", label: "View" },
  { value: "login", label: "Login" },
  { value: "logout", label: "Logout" },
  { value: "approve", label: "Approve" },
  { value: "reject", label: "Reject" },
];

const getActionIcon = (actionType: string) => {
  switch (actionType) {
    case "create":
      return <Plus className="h-4 w-4" />;
    case "update":
      return <Edit className="h-4 w-4" />;
    case "delete":
      return <Trash2 className="h-4 w-4" />;
    case "view":
      return <Eye className="h-4 w-4" />;
    case "login":
      return <LogIn className="h-4 w-4" />;
    case "logout":
      return <LogOut className="h-4 w-4" />;
    case "approve":
      return <Shield className="h-4 w-4" />;
    case "reject":
      return <Shield className="h-4 w-4" />;
    default:
      return <FileText className="h-4 w-4" />;
  }
};

const getActionBadgeVariant = (actionType: string) => {
  switch (actionType) {
    case "create":
      return "bg-success/10 text-success border-success/20";
    case "update":
      return "bg-primary/10 text-primary border-primary/20";
    case "delete":
      return "bg-danger/10 text-danger border-danger/20";
    case "view":
      return "bg-muted text-muted-foreground border-border";
    case "login":
      return "bg-accent/10 text-accent border-accent/20";
    case "logout":
      return "bg-warning/10 text-warning border-warning/20";
    case "approve":
      return "bg-success/10 text-success border-success/20";
    case "reject":
      return "bg-danger/10 text-danger border-danger/20";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
};

export default function AuditLog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState("All Users");
  const [selectedActionType, setSelectedActionType] = useState("all");
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);

  const filteredLogs = mockAuditLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.resource.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesUser =
      selectedUser === "All Users" || log.user.name === selectedUser;

    const matchesActionType =
      selectedActionType === "all" || log.actionType === selectedActionType;

    const matchesDateRange =
      (!startDate || log.timestamp >= startDate) &&
      (!endDate || log.timestamp <= new Date(endDate.getTime() + 86400000));

    return matchesSearch && matchesUser && matchesActionType && matchesDateRange;
  });

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedUser("All Users");
    setSelectedActionType("all");
    setStartDate(undefined);
    setEndDate(undefined);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Audit Log</h1>
            <p className="text-muted-foreground">
              Track all system activities for compliance and security
            </p>
          </div>
          <Button className="gap-2">
            <Download className="h-4 w-4" />
            Export Log
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="card-elevated">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{mockAuditLogs.length}</p>
                    <p className="text-sm text-muted-foreground">Total Entries</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="card-elevated">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                    <Plus className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {mockAuditLogs.filter((l) => l.actionType === "create").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Created</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="card-elevated">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                    <Edit className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {mockAuditLogs.filter((l) => l.actionType === "update").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Updated</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="card-elevated">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-danger/10">
                    <Trash2 className="h-6 w-6 text-danger" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {mockAuditLogs.filter((l) => l.actionType === "delete").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Deleted</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Filters */}
        <Card className="card-elevated">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Filter className="h-5 w-5" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {/* Search */}
              <div className="relative lg:col-span-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search logs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* User Filter */}
              <Select value={selectedUser} onValueChange={setSelectedUser}>
                <SelectTrigger>
                  <User className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Select user" />
                </SelectTrigger>
                <SelectContent>
                  {users.map((user) => (
                    <SelectItem key={user} value={user}>
                      {user}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Action Type Filter */}
              <Select value={selectedActionType} onValueChange={setSelectedActionType}>
                <SelectTrigger>
                  <Settings className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Action type" />
                </SelectTrigger>
                <SelectContent>
                  {actionTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Start Date */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "justify-start text-left font-normal",
                      !startDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(startDate, "dd MMM yyyy", { locale: id }) : "Start date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>

              {/* End Date */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "justify-start text-left font-normal",
                      !endDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {endDate ? format(endDate, "dd MMM yyyy", { locale: id }) : "End date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Clear Filters */}
            {(searchQuery || selectedUser !== "All Users" || selectedActionType !== "all" || startDate || endDate) && (
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredLogs.length} of {mockAuditLogs.length} entries
                </p>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear all filters
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Audit Log Table */}
        <Card className="card-elevated">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[180px]">Timestamp</TableHead>
                  <TableHead className="w-[180px]">User</TableHead>
                  <TableHead className="w-[120px]">Action</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead className="w-[120px]">Resource ID</TableHead>
                  <TableHead className="w-[120px]">IP Address</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-32 text-center">
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <FileText className="h-8 w-8" />
                        <p>No audit logs found</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredLogs.map((log, index) => (
                    <motion.tr
                      key={log.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="border-b transition-colors hover:bg-muted/50"
                    >
                      <TableCell className="font-mono text-sm">
                        <div className="flex flex-col">
                          <span>{format(log.timestamp, "dd MMM yyyy", { locale: id })}</span>
                          <span className="text-xs text-muted-foreground">
                            {format(log.timestamp, "HH:mm:ss")}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                            {log.user.name.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div>
                            <p className="font-medium">{log.user.name}</p>
                            <p className="text-xs text-muted-foreground">{log.user.role}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn("gap-1", getActionBadgeVariant(log.actionType))}
                        >
                          {getActionIcon(log.actionType)}
                          {log.actionType.charAt(0).toUpperCase() + log.actionType.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{log.action}</p>
                          <p className="text-sm text-muted-foreground">{log.details}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <code className="rounded bg-muted px-2 py-1 text-xs">
                          {log.resourceId}
                        </code>
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {log.ipAddress}
                      </TableCell>
                    </motion.tr>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
