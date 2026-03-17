import { Shield, Github, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-indigo-400/20 bg-[#02020b]/75 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-300/40 bg-indigo-300/15 shadow-[0_0_18px_rgba(129,140,248,0.4)]">
            <Shield className="h-4 w-4 text-indigo-100" />
          </div>
          <span className="text-lg font-bold font-display tracking-tight text-indigo-50">
            VibeAudit
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/repo-scans" className="text-sm text-indigo-200/65 transition-colors hover:text-indigo-100">
            Chrome Scans
          </Link>
          <Link to="/dashboard" className="text-sm text-indigo-200/65 transition-colors hover:text-indigo-100">
            Control Center
          </Link>
          <a href="#flow" className="text-sm text-indigo-200/65 transition-colors hover:text-indigo-100">
            Workflow
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/signin" className="hidden sm:block text-sm font-medium text-indigo-200/65 transition-colors hover:text-indigo-100 mr-2">
            Log in
          </Link>
          <Button variant="ghost" size="sm" className="hidden gap-2 border border-indigo-300/20 bg-indigo-300/5 text-indigo-100 hover:bg-indigo-300/10 lg:flex">
            <Github className="h-4 w-4" />
            <span>Star</span>
          </Button>
          <Link to="/dashboard">
            <Button size="sm" className="gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 font-mono text-xs text-white shadow-[0_0_24px_rgba(99,102,241,0.4)] hover:from-indigo-400 hover:to-cyan-400">
              Open Control Center
              <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
