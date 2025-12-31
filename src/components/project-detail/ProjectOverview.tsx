import { motion } from "framer-motion";
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Package,
  Truck,
  HardHat
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

interface MaterialItem {
  name: string;
  used: number;
  total: number;
  unit: string;
}

const teamMembers: TeamMember[] = [
  { id: "1", name: "Ir. Budi Santoso", role: "Project Manager" },
  { id: "2", name: "Dewi Kusuma, ST", role: "Site Engineer" },
  { id: "3", name: "Ahmad Fauzi", role: "QC Inspector" },
  { id: "4", name: "Rudi Hartono", role: "Supervisor Lapangan" },
  { id: "5", name: "Siti Nurhaliza", role: "Admin Proyek" },
  { id: "6", name: "Bambang Wijaya", role: "K3 Officer" },
];

const materials: MaterialItem[] = [
  { name: "Beton Ready Mix", used: 15000, total: 20000, unit: "m³" },
  { name: "Besi Tulangan", used: 3500, total: 5000, unit: "ton" },
  { name: "Bekisting Multiplek", used: 8000, total: 10000, unit: "lembar" },
  { name: "Agregat Kasar", used: 12000, total: 15000, unit: "m³" },
];

const recentActivities = [
  { text: "Pengecoran lantai 5 selesai 100%", time: "2 jam lalu", type: "success" },
  { text: "Material besi tiba di lokasi", time: "5 jam lalu", type: "info" },
  { text: "Inspeksi K3 mingguan dilaksanakan", time: "1 hari lalu", type: "info" },
  { text: "Kendala cuaca - hujan lebat", time: "2 hari lalu", type: "warning" },
];

interface ProjectOverviewProps {
  projectId: string;
}

export function ProjectOverview({ projectId }: ProjectOverviewProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Team Members */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="shadow-card h-full">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              Tim Proyek
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                    <HardHat className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Material Usage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card className="shadow-card h-full">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" />
              Penggunaan Material
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {materials.map((material, index) => {
                const percentage = (material.used / material.total) * 100;
                return (
                  <div key={index}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-medium">{material.name}</span>
                      <span className="text-muted-foreground">
                        {material.used.toLocaleString()} / {material.total.toLocaleString()} {material.unit}
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activities */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Card className="shadow-card h-full">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Aktivitas Terbaru
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${
                    activity.type === "success" ? "bg-success" :
                    activity.type === "warning" ? "bg-warning" : "bg-primary"
                  }`} />
                  <div>
                    <p className="text-sm">{activity.text}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <Card className="shadow-card h-full">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Truck className="h-4 w-4 text-primary" />
              Statistik Cepat
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <p className="text-2xl font-bold text-primary">156</p>
                <p className="text-xs text-muted-foreground">Hari Kerja</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <p className="text-2xl font-bold text-success">98%</p>
                <p className="text-xs text-muted-foreground">Kehadiran</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <p className="text-2xl font-bold text-accent">24</p>
                <p className="text-xs text-muted-foreground">Laporan Disetujui</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-warning/20">
                <div className="flex items-center justify-center gap-1">
                  <AlertTriangle className="h-4 w-4 text-warning" />
                  <p className="text-2xl font-bold text-warning">3</p>
                </div>
                <p className="text-xs text-muted-foreground">Issues Aktif</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
