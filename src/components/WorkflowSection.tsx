import { Code, GitCommit, GitPullRequest, BarChart3, Rocket } from "lucide-react";

const steps = [
  { icon: Code, label: "Coding", tool: "VS Code Extension", desc: "Warns in real-time" },
  { icon: GitCommit, label: "Commit", tool: "CLI", desc: "Runs audit scan" },
  { icon: GitPullRequest, label: "PR Open", tool: "Chrome Extension", desc: "Shows status badge" },
  { icon: BarChart3, label: "Review", tool: "Dashboard", desc: "Team reviews report" },
  { icon: Rocket, label: "Deploy", tool: "Engine", desc: "GO / NO-GO decision" },
];

const WorkflowSection = () => {
  return (
    <section id="flow" className="py-32 relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <p className="text-xs font-mono text-cyan-300/70 mb-3 tracking-widest uppercase">Developer Lifecycle</p>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-4 text-indigo-50">
            Entire SDLC. Covered.
          </h2>
          <p className="text-indigo-100/55 max-w-xl mx-auto">
            From first keystroke to production deployment — every stage is audited.
          </p>
        </div>

        {/* Horizontal flow */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection line */}
          <div className="absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-400/30 to-transparent hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <div key={step.label} className="flex flex-col items-center text-center group">
                <div className="relative mb-4">
                  <div className="h-12 w-12 rounded-xl border border-indigo-300/25 bg-[#0a0920]/70 flex items-center justify-center transition-all duration-300 group-hover:border-cyan-300/50" style={{boxShadow:'none'}} onMouseEnter={e=>(e.currentTarget as HTMLDivElement).style.boxShadow='0 0 20px rgba(56,189,248,0.4), 0 0 40px rgba(56,189,248,0.15), inset 0 0 12px rgba(56,189,248,0.06)'} onMouseLeave={e=>(e.currentTarget as HTMLDivElement).style.boxShadow='none'}>
                    <step.icon className="h-5 w-5 text-indigo-300" />
                  </div>
                  {/* Step number */}
                  <div className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                    <span className="text-[10px] font-mono font-bold text-white">{i + 1}</span>
                  </div>
                </div>
                <h3 className="text-sm font-semibold font-display mb-1 text-indigo-50">{step.label}</h3>
                <p className="text-[10px] font-mono text-cyan-300/70 mb-1">{step.tool}</p>
                <p className="text-xs text-indigo-100/50">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
