import { motion } from "framer-motion";
import { FileSearch, Code2, Clock, Shield } from "lucide-react";
import type { AuditResult } from "@/hooks/useAuditEngine";

interface ScanStatsProps {
  result: AuditResult;
}

const ScanStats = ({ result }: ScanStatsProps) => {
  const stats = [
    { icon: FileSearch, label: "Files Scanned", value: result.scannedFiles.toString() },
    { icon: Code2, label: "Lines Analyzed", value: result.totalLines.toLocaleString() },
    { icon: Shield, label: "Issues Found", value: result.issues.length.toString() },
    { icon: Clock, label: "Scan Duration", value: result.scanDuration },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * i }}
          className="rounded-xl border border-indigo-300/20 bg-indigo-300/5 p-4 text-center shadow-[0_10px_30px_rgba(37,99,235,0.15)] backdrop-blur-sm"
        >
          <stat.icon className="mx-auto mb-2 h-4 w-4 text-indigo-200" />
          <p className="font-mono text-lg font-bold text-indigo-50">{stat.value}</p>
          <p className="text-[10px] font-mono uppercase text-indigo-100/55">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default ScanStats;
