import { motion } from "framer-motion";
import type { RiskCategory } from "@/hooks/useAuditEngine";

interface RiskBreakdownProps {
  categories: RiskCategory[];
}

const statusIcon = {
  fail: "❌",
  warning: "⚠️",
  pass: "✅",
};

const statusColor = {
  fail: "text-rose-300",
  warning: "text-amber-300",
  pass: "text-cyan-300",
};

const RiskBreakdown = ({ categories }: RiskBreakdownProps) => {
  return (
    <div className="overflow-hidden rounded-lg border border-indigo-300/20 bg-[#0a0920]/80">
      <div className="border-b border-indigo-300/20 bg-indigo-300/10 px-4 py-3">
        <h3 className="text-sm font-mono font-semibold text-indigo-100">RISK BREAKDOWN</h3>
      </div>
      <div className="divide-y divide-indigo-300/10">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
            className="flex items-center justify-between px-4 py-3 transition-colors hover:bg-indigo-300/10"
          >
            <div className="flex items-center gap-3">
              <span className="text-base">{statusIcon[cat.status]}</span>
              <span className="text-sm font-medium text-indigo-50">{cat.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-1.5 w-24 overflow-hidden rounded-full bg-indigo-950/90">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    backgroundColor:
                      cat.status === "fail"
                        ? "rgb(251 113 133)"
                        : cat.status === "warning"
                        ? "rgb(252 211 77)"
                        : "rgb(103 232 249)",
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.score}%` }}
                  transition={{ delay: 0.2 * i, duration: 0.8 }}
                />
              </div>
              <span className={`text-xs font-mono font-bold w-8 text-right ${statusColor[cat.status]}`}>
                {cat.score}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RiskBreakdown;
