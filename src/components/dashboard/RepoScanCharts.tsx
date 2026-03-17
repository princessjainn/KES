import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis } from "recharts";
import type { AuditResult } from "@/hooks/useAuditEngine";

interface RepoScanChartsProps {
  result: AuditResult;
}

const PIE_COLORS = ["#fb7185", "#f59e0b", "#67e8f9"];

const RepoScanCharts = ({ result }: RepoScanChartsProps) => {
  const high = result.issues.filter((issue) => issue.severity === "high").length;
  const medium = result.issues.filter((issue) => issue.severity === "medium").length;
  const low = result.issues.filter((issue) => issue.severity === "low").length;

  const severityData = [
    { name: "High", value: high },
    { name: "Medium", value: medium },
    { name: "Low", value: low },
  ];

  const categoryData = result.categories.map((category) => ({
    name: category.name,
    score: category.score,
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-indigo-300/20 bg-[#0a0920]/70 p-4 shadow-[0_20px_60px_rgba(45,12,97,0.35)] backdrop-blur-md">
        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-indigo-100/70">Issue Severity Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={severityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                innerRadius={55}
                outerRadius={88}
                dataKey="value"
                nameKey="name"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {severityData.map((entry, index) => (
                  <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#05040f",
                  border: "1px solid rgba(129, 140, 248, 0.35)",
                  borderRadius: "10px",
                  color: "#e0e7ff",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-indigo-300/20 bg-[#0a0920]/70 p-4 shadow-[0_20px_60px_rgba(45,12,97,0.35)] backdrop-blur-md">
        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-indigo-100/70">Category Scores</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} margin={{ top: 8, right: 12, left: -20, bottom: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(129, 140, 248, 0.18)" />
              <XAxis dataKey="name" angle={-20} textAnchor="end" height={52} tick={{ fill: "#a5b4fc", fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fill: "#a5b4fc", fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#05040f",
                  border: "1px solid rgba(129, 140, 248, 0.35)",
                  borderRadius: "10px",
                  color: "#e0e7ff",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="score" fill="#67e8f9" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RepoScanCharts;
