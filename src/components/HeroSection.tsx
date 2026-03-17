import { ArrowRight, Radar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      {/* Orbit rings */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-300/25" style={{boxShadow:'0 0 32px rgba(99,102,241,0.12),inset 0 0 32px rgba(99,102,241,0.06)'}} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[950px] w-[950px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-400/15" style={{boxShadow:'0 0 24px rgba(99,102,241,0.08)'}} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[1200px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/10" style={{boxShadow:'0 0 40px rgba(56,189,248,0.08),inset 0 0 40px rgba(56,189,248,0.04)'}} />
      {/* Orbit dots */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300" style={{boxShadow:'0 0 10px 3px rgba(56,189,248,0.9),0 0 24px 6px rgba(56,189,248,0.5)'}} />
        <div className="absolute right-0 top-1/2 h-1.5 w-1.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-300" style={{boxShadow:'0 0 8px 2px rgba(129,140,248,0.9),0 0 20px 4px rgba(129,140,248,0.5)'}} />
        <div className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-200" style={{boxShadow:'0 0 8px 2px rgba(56,189,248,0.8),0 0 18px 4px rgba(56,189,248,0.4)'}} />
      </div>

      {/* Dim background image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="h-full w-full object-cover opacity-15 saturate-50 brightness-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#02020b]/70 via-[#02020b]/80 to-[#02020b]" />
      </div>

      <div className="relative z-10 container mx-auto max-w-4xl px-6 text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-1.5">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
          <span className="font-mono text-xs text-indigo-200">Chrome Extension + VibeAudit Platform</span>
        </div>

        <h1 className="mb-6 font-display text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="text-slate-100">Build Fast.</span>
          <br />
          <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">Launch Safely.</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-indigo-100/65 sm:text-xl">
          Scan GitHub repos with the Chrome extension, review issues in brief, and make GO or NO-GO release decisions from one control center.
        </p>

        <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link to="/repo-scans">
            <Button size="lg" className="gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 font-mono text-sm px-8 text-white shadow-[0_0_32px_rgba(99,102,241,0.45)] hover:from-indigo-400 hover:to-cyan-400">
              Open Chrome Scan Hub
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="outline" size="lg" className="gap-2 border-indigo-300/40 bg-indigo-300/8 font-mono text-sm px-8 text-indigo-100 hover:bg-indigo-300/15">
              <Radar className="h-4 w-4" />
              Open Control Center
            </Button>
          </Link>
        </div>

        {/* Terminal preview */}
        <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-indigo-300/30 bg-[#07061a]/90 backdrop-blur-md" style={{ boxShadow: "0 30px 90px rgba(45,12,97,0.55), 0 0 0 1px rgba(99,102,241,0.15), 0 0 60px rgba(99,102,241,0.18), 0 0 120px rgba(56,189,248,0.08)" }}>
          <div className="flex items-center gap-2 border-b border-indigo-300/20 bg-indigo-300/8 px-4 py-3">
            <div className="h-3 w-3 rounded-full bg-rose-400/70" />
            <div className="h-3 w-3 rounded-full bg-amber-400/70" />
            <div className="h-3 w-3 rounded-full bg-cyan-400/70" />
            <span className="ml-2 font-mono text-xs text-indigo-200/60">platform orchestration</span>
          </div>
          <div className="p-6 text-left font-mono text-sm leading-7">
            <div>
              <span className="text-cyan-300">&gt;</span><span className="text-indigo-100/70"> vibeaudit chrome-scan "vercel/next.js"</span>
            </div>
            <div className="mt-2">
              <span className="text-indigo-300">⠋</span><span className="text-indigo-100/55"> Analyzing repo tree, workflows, and release blockers...</span>
            </div>
            <div className="mt-2">
              <span className="text-cyan-300">✓</span>{" "}
              <span className="text-indigo-50">Brief findings generated for report handoff</span>
            </div>
            <div>
              <span className="text-cyan-300">✓</span>{" "}
              <span className="text-indigo-50">Chrome repo scan synced to control center</span>
            </div>
            <div>
              <span className="text-cyan-300">✓</span>{" "}
              <span className="text-indigo-50">Control Center verdict: </span>
              <span className="font-bold text-cyan-300">GO ✓</span>
            </div>
            <div className="mt-2 text-indigo-100/45">
              Chrome Extension · Dashboard · VS Code · CLI
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
