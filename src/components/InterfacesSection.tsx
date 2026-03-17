import { Terminal, Code, Monitor, Globe, ArrowRight } from "lucide-react";

const interfaces = [
  {
    icon: Terminal,
    title: "CLI Tool",
    tag: "FOUNDATION",
    command: "vibeaudit scan .",
    description: "Local scanning and CI/CD automation. Developers trust terminal tools — this is your core execution layer.",
    features: ["GitHub Actions integration", "Pipeline checks", "Local scanning", "JSON & SARIF output"],
  },
  {
    icon: Code,
    title: "VS Code Extension",
    tag: "REAL-TIME",
    command: null,
    description: "Catch production risks while coding. Shift security left — detect issues before they reach deployment.",
    features: ["Inline warnings", "Hardcoded secret detection", "AI hallucination flags", "One-click fixes"],
  },
  {
    icon: Monitor,
    title: "Dashboard",
    tag: "DECISIONS",
    command: null,
    description: "Management reporting and visualization center. Go/No-Go decisions backed by data, not gut feeling.",
    features: ["Vibe Score trends", "Risk categories", "Compliance gaps", "Cost predictions"],
  },
  {
    icon: Globe,
    title: "Chrome Extension",
    tag: "ZERO FRICTION",
    command: null,
    description: "Audit directly on GitHub PRs, commits, and repos. Injects VibeAudit status badges into your natural workflow.",
    features: ["GitHub PR badges", "One-click audit", "Repo scoring", "Team notifications"],
  },
];

const InterfacesSection = () => {
  return (
    <section id="interfaces" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-xs font-mono text-cyan-300/70 mb-3 tracking-widest uppercase">Interfaces</p>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-4 text-indigo-50">
            Four Tools. One Brain.
          </h2>
          <p className="text-indigo-100/55 max-w-xl mx-auto">
            Each interface serves a distinct role in the developer lifecycle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {interfaces.map((item) => (
            <div
              key={item.title}
              className="group rounded-xl border border-indigo-300/20 bg-[#0a0920]/70 p-8 transition-all duration-300 hover:border-indigo-300/40 hover:bg-indigo-300/8 hover:shadow-[0_0_32px_rgba(129,140,248,0.15)] backdrop-blur-sm"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-indigo-400/15 border border-indigo-300/20 flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-indigo-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-display text-indigo-50">{item.title}</h3>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-cyan-300 bg-cyan-300/10 border border-cyan-300/20 px-2 py-1 rounded-full">
                  {item.tag}
                </span>
              </div>

              {item.command && (
                <div className="rounded-md bg-[#06051a] border border-indigo-300/20 px-4 py-2 mb-4 font-mono text-xs text-indigo-100/55">
                  <span className="text-cyan-300">$</span> {item.command}
                </div>
              )}

              <p className="text-sm text-indigo-100/55 mb-6 leading-relaxed">{item.description}</p>

              <ul className="space-y-2">
                {item.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-indigo-200/70">
                    <ArrowRight className="h-3 w-3 text-cyan-400/70 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InterfacesSection;
