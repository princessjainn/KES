import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, FileCode2, AlertTriangle, AlertCircle, Info } from "lucide-react";
import type { AuditIssue, Severity } from "@/hooks/useAuditEngine";

interface IssuePanelProps {
  issues: AuditIssue[];
  onSelectIssue?: (issue: AuditIssue) => void;
}

const severityConfig: Record<Severity, { icon: typeof AlertCircle; label: string; className: string }> = {
  high: { icon: AlertCircle, label: "HIGH", className: "border-rose-300/40 bg-rose-300/10 text-rose-200" },
  medium: { icon: AlertTriangle, label: "MED", className: "border-amber-300/40 bg-amber-300/10 text-amber-200" },
  low: { icon: Info, label: "LOW", className: "border-indigo-300/30 bg-indigo-300/10 text-indigo-100" },
};

const IssuePanel = ({ issues, onSelectIssue }: IssuePanelProps) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const highCount = issues.filter((i) => i.severity === "high").length;
  const medCount = issues.filter((i) => i.severity === "medium").length;
  const lowCount = issues.filter((i) => i.severity === "low").length;

  return (
    <div className="overflow-hidden rounded-lg border border-indigo-300/20 bg-[#0a0920]/80">
      <div className="flex items-center justify-between border-b border-indigo-300/20 bg-indigo-300/10 px-4 py-3">
        <h3 className="text-sm font-mono font-semibold text-indigo-100">ISSUES ({issues.length})</h3>
        <div className="flex gap-2 text-xs font-mono">
          <span className="text-rose-300">{highCount} HIGH</span>
          <span className="text-amber-300">{medCount} MED</span>
          <span className="text-indigo-100/70">{lowCount} LOW</span>
        </div>
      </div>

      <div className="max-h-[500px] divide-y divide-indigo-300/10 overflow-y-auto">
        {issues.map((issue, i) => {
          const config = severityConfig[issue.severity];
          const Icon = config.icon;
          const isExpanded = expandedId === issue.id;

          return (
            <motion.div
              key={issue.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05 * i }}
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : issue.id)}
                className="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-indigo-300/10"
              >
                <div className={`mt-0.5 flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${config.className}`}>
                  <Icon className="h-3 w-3" />
                  {config.label}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-indigo-50">{issue.title}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-indigo-100/55">
                    <FileCode2 className="h-3 w-3" />
                    {issue.file}:{issue.line}
                  </p>
                </div>
                <ChevronDown className={`h-4 w-4 text-indigo-100/50 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 space-y-3">
                      <p className="text-xs text-indigo-100/70">{issue.description}</p>

                      <div className="rounded-md border border-rose-300/25 bg-rose-300/8 p-3">
                        <p className="mb-1 text-[10px] font-mono text-rose-200/70">VULNERABLE CODE</p>
                        <pre className="whitespace-pre-wrap text-xs font-mono text-indigo-50">{issue.code}</pre>
                      </div>

                      <div className="rounded-md border border-cyan-300/25 bg-cyan-300/8 p-3">
                        <p className="mb-1 text-[10px] font-mono text-cyan-200/80">AI FIX SUGGESTION</p>
                        <pre className="whitespace-pre-wrap text-xs font-mono text-indigo-50">{issue.fix}</pre>
                      </div>

                      {onSelectIssue && (
                        <button
                          onClick={() => onSelectIssue(issue)}
                          className="text-xs font-mono text-cyan-200 hover:underline"
                        >
                          → Open in Editor
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default IssuePanel;
