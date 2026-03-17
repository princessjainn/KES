import { ArrowRight, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="relative max-w-3xl mx-auto text-center rounded-2xl border border-indigo-300/35 bg-[#0a0920]/80 p-16 overflow-hidden backdrop-blur-md" style={{boxShadow:'0 0 80px rgba(99,102,241,0.22), 0 0 160px rgba(56,189,248,0.10), 0 0 0 1px rgba(129,140,248,0.08), inset 0 0 40px rgba(99,102,241,0.06)'}}>
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/15 via-cyan-500/8 to-indigo-500/15 blur-xl" />
          <div className="relative z-10">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-indigo-300/40 bg-indigo-300/10 shadow-[0_0_24px_rgba(129,140,248,0.35)]">
              <Shield className="h-8 w-8 text-indigo-200" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-4 text-indigo-50">
              Ship AI Code You Trust
            </h2>
            <p className="text-indigo-100/55 max-w-lg mx-auto mb-8">
              Stop guessing if your AI-generated code is production-ready.
              Get automated trust decisions in seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button size="lg" className="gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 font-mono text-sm px-8 text-white shadow-[0_0_28px_rgba(99,102,241,0.45)] hover:from-indigo-400 hover:to-cyan-400">
                  Start Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="gap-2 border-indigo-300/35 bg-indigo-300/8 font-mono text-sm px-8 text-indigo-100 hover:bg-indigo-300/15">
                View Docs
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
