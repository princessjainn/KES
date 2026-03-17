import { Brain, Terminal, Monitor, Globe, Code } from "lucide-react";

const nodes = [
  { id: "cli", label: "CLI Tool", icon: Terminal, desc: "CI/CD & local scanning" },
  { id: "vscode", label: "VS Code", icon: Code, desc: "Real-time code guardian" },
  { id: "dashboard", label: "Dashboard", icon: Monitor, desc: "Visualization & decisions" },
  { id: "chrome", label: "Chrome Ext", icon: Globe, desc: "GitHub workflow automation" },
];

const ArchitectureSection = () => {
  return (
    <section id="architecture" className="py-32 relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <p className="text-xs font-mono text-cyan-300/70 mb-3 tracking-widest uppercase">Core Architecture</p>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-4 text-indigo-50">
            One Engine. Every Interface.
          </h2>
          <p className="text-indigo-100/55 max-w-xl mx-auto">
            All tools connect to a single Audit Intelligence Engine. Zero logic duplication.
          </p>
        </div>

        {/* Engine node */}
        <div className="flex flex-col items-center">
          <div className="relative mb-16">
            <div className="absolute -inset-8 rounded-full bg-indigo-400/15 blur-2xl animate-pulse" />
            <div className="relative w-36 h-36 rounded-2xl border-2 border-indigo-400/60 bg-[#0a0920]/80 flex flex-col items-center justify-center gap-2" style={{boxShadow:'0 0 40px rgba(129,140,248,0.4), 0 0 80px rgba(99,102,241,0.2), inset 0 0 30px rgba(99,102,241,0.08)'}}>
              <Brain className="h-10 w-10 text-indigo-200" />
              <span className="text-xs font-mono text-cyan-300 font-semibold">ENGINE</span>
            </div>
          </div>

          {/* Connection line */}
          <div className="w-px h-12 bg-gradient-to-b from-indigo-400/60 to-indigo-300/10" />

          {/* Horizontal connector */}
          <div className="relative w-full max-w-3xl">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-full bg-gradient-to-r from-transparent via-indigo-400/30 to-transparent" />
          </div>

          {/* Interface nodes */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 w-full max-w-4xl">
            {nodes.map((node) => (
              <div key={node.id} className="group relative">
                {/* Vertical connector */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-px h-8 bg-indigo-400/25" />
                <div className="rounded-xl border border-indigo-300/20 bg-[#0a0920]/70 p-6 text-center transition-all duration-300 hover:border-indigo-300/55 hover:bg-indigo-300/8" style={{boxShadow:'0 0 1px rgba(129,140,248,0.1)'}} onMouseEnter={e=>(e.currentTarget as HTMLDivElement).style.boxShadow='0 0 24px rgba(129,140,248,0.28), 0 0 48px rgba(99,102,241,0.14), inset 0 0 16px rgba(99,102,241,0.06)'} onMouseLeave={e=>(e.currentTarget as HTMLDivElement).style.boxShadow='0 0 1px rgba(129,140,248,0.1)'}>
                  <node.icon className="h-7 w-7 text-indigo-300 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="text-sm font-semibold font-display mb-1 text-indigo-50">{node.label}</h3>
                  <p className="text-xs text-indigo-100/55">{node.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
