import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { Project } from "@/hooks/use-projects";

interface BudgetChartProps {
  projects?: Project[];
}

export function BudgetChart({ projects }: BudgetChartProps) {
  const data = (projects || []).slice(0, 6).map((p) => ({
    project: p.name.length > 15 ? p.name.slice(0, 15) + "…" : p.name,
    budget: Number(p.budget) / 1e9,
    used: Number(p.spent_budget) / 1e9,
  }));

  const formatValue = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency", currency: "IDR", notation: "compact", maximumFractionDigits: 0,
    }).format(value * 1e9);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="rounded-xl border bg-card p-6 shadow-card">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Budget Utilization</h3>
        <p className="text-sm text-muted-foreground">Budget vs Actual Spending per Project</p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="project" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}M`} />
            <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} labelStyle={{ color: "hsl(var(--foreground))" }} formatter={(value: number) => formatValue(value)} />
            <Legend />
            <Bar dataKey="budget" name="Budget" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="used" name="Terpakai" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
