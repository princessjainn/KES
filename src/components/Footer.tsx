import { Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-indigo-300/10 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-full border border-indigo-300/30 bg-indigo-300/10">
              <Shield className="h-3.5 w-3.5 text-indigo-200" />
            </div>
            <span className="text-sm font-bold font-display text-indigo-100">VibeAudit</span>
          </div>
          <p className="text-xs text-indigo-100/35 font-mono">
            Production Trust for AI Code · © 2026
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-indigo-200/45 hover:text-indigo-100 transition-colors">GitHub</a>
            <a href="#" className="text-xs text-indigo-200/45 hover:text-indigo-100 transition-colors">Docs</a>
            <a href="#" className="text-xs text-indigo-200/45 hover:text-indigo-100 transition-colors">Discord</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
