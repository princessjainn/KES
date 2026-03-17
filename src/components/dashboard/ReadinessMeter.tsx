import { motion } from "framer-motion";

interface ReadinessMeterProps {
  score: number;
  goNoGo: "GO" | "NO-GO";
}

const ReadinessMeter = ({ score, goNoGo }: ReadinessMeterProps) => {
  const circumference = 2 * Math.PI * 90;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "rgb(103 232 249)" : score >= 60 ? "rgb(252 211 77)" : "rgb(251 113 133)";

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-56 h-56">
        <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
          <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(129,140,248,0.25)" strokeWidth="8" />
          <motion.circle
            cx="100" cy="100" r="90" fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-5xl font-bold font-display"
            style={{ color }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {score}%
          </motion.span>
          <span className="mt-1 text-xs font-mono text-indigo-100/60">READY</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className={`rounded-full px-6 py-2 font-mono text-sm font-bold tracking-widest ${
          goNoGo === "GO"
            ? "border border-cyan-300/40 bg-cyan-300/12 text-cyan-200"
            : "border border-rose-300/40 bg-rose-300/12 text-rose-200"
        }`}
      >
        {goNoGo === "GO" ? "GO FOR PRODUCTION" : "NO-GO"}
      </motion.div>
    </div>
  );
};

export default ReadinessMeter;
