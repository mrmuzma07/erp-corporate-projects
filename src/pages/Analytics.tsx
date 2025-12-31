import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, TrendingUp, TrendingDown, Minus } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const progressData = [
  { month: "Jan", actual: 15, target: 20 },
  { month: "Feb", actual: 28, target: 35 },
  { month: "Mar", actual: 42, target: 45 },
  { month: "Apr", actual: 55, target: 55 },
  { month: "May", actual: 68, target: 65 },
  { month: "Jun", actual: 75, target: 75 },
  { month: "Jul", actual: 82, target: 85 },
  { month: "Aug", actual: 88, target: 90 },
];

const budgetData = [
  { project: "Tol Semarang", budget: 600, used: 450 },
  { project: "Gedung Jakarta", budget: 200, used: 180 },
  { project: "Jembatan Surabaya", budget: 350, used: 120 },
  { project: "Pelabuhan Makassar", budget: 850, used: 780 },
  { project: "Bandara Bali", budget: 2000, used: 1200 },
];

const issueDistribution = [
  { name: "High", value: 8, color: "hsl(var(--danger))" },
  { name: "Medium", value: 12, color: "hsl(var(--warning))" },
  { name: "Low", value: 5, color: "hsl(var(--info))" },
];

const teamPerformance = [
  { team: "Tim A", score: 92, reports: 45, onTime: 98 },
  { team: "Tim B", score: 88, reports: 38, onTime: 95 },
  { team: "Tim C", score: 85, reports: 52, onTime: 90 },
  { team: "Tim D", score: 78, reports: 30, onTime: 82 },
  { team: "Tim E", score: 95, reports: 48, onTime: 100 },
];

const metrics = [
  { label: "Avg. Report Time", value: "12 min", trend: "decrease", change: 15 },
  { label: "Compliance Rate", value: "96%", trend: "increase", change: 4 },
  { label: "Issue Resolution", value: "2.5 days", trend: "decrease", change: 20 },
  { label: "Budget Accuracy", value: "94%", trend: "neutral", change: 0 },
];

const AnalyticsPage = () => {
  return (
    <DashboardLayout>
      <DashboardHeader title="Analytics" subtitle="Insights dan analisis performa" />

      <div className="p-6 space-y-6">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-4"
        >
          <Select defaultValue="all">
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Proyek" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Proyek</SelectItem>
              <SelectItem value="tol">Jalan Tol Semarang-Solo</SelectItem>
              <SelectItem value="gedung">Gedung Perkantoran Jakarta</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="6months">
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Periode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">1 Bulan</SelectItem>
              <SelectItem value="3months">3 Bulan</SelectItem>
              <SelectItem value="6months">6 Bulan</SelectItem>
              <SelectItem value="1year">1 Tahun</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" className="ml-auto">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </motion.div>

        {/* Quick Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="rounded-xl border bg-card p-5 shadow-card"
            >
              <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                <div className="flex items-center gap-1">
                  {metric.trend === "increase" && (
                    <TrendingUp className="h-4 w-4 text-success" />
                  )}
                  {metric.trend === "decrease" && (
                    <TrendingDown className="h-4 w-4 text-success" />
                  )}
                  {metric.trend === "neutral" && (
                    <Minus className="h-4 w-4 text-muted-foreground" />
                  )}
                  {metric.change > 0 && (
                    <span className="text-sm text-success">{metric.change}%</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Charts Row 1 */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Progress Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-xl border bg-card p-6 shadow-card"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground">Progress Trend</h3>
              <p className="text-sm text-muted-foreground">Actual vs Target Progress</p>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="actual" name="Actual" stroke="hsl(var(--accent))" strokeWidth={3} />
                  <Line type="monotone" dataKey="target" name="Target" stroke="hsl(var(--muted-foreground))" strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Budget Utilization */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="rounded-xl border bg-card p-6 shadow-card"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground">Budget Utilization</h3>
              <p className="text-sm text-muted-foreground">Budget vs Actual per Project (in Miliar)</p>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={budgetData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis dataKey="project" type="category" stroke="hsl(var(--muted-foreground))" fontSize={12} width={120} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="budget" name="Budget" fill="hsl(var(--muted))" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="used" name="Terpakai" fill="hsl(var(--accent))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Issue Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="rounded-xl border bg-card p-6 shadow-card"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground">Issue Distribution</h3>
              <p className="text-sm text-muted-foreground">By Urgency Level</p>
            </div>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={issueDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {issueDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Team Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="lg:col-span-2 rounded-xl border bg-card p-6 shadow-card"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground">Team Performance</h3>
              <p className="text-sm text-muted-foreground">Quality Score & On-Time Rate</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Team</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Quality Score</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Reports</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">On-Time Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {teamPerformance.map((team) => (
                    <tr key={team.team} className="border-b last:border-0">
                      <td className="py-3 px-4 font-medium">{team.team}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-20 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-accent rounded-full"
                              style={{ width: `${team.score}%` }}
                            />
                          </div>
                          <span className="text-sm">{team.score}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">{team.reports}</td>
                      <td className="py-3 px-4">
                        <span
                          className={
                            team.onTime >= 95
                              ? "text-success"
                              : team.onTime >= 85
                              ? "text-warning"
                              : "text-danger"
                          }
                        >
                          {team.onTime}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
