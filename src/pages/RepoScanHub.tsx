import { useEffect, useState } from "react";
import { ArrowRight, Github, Radar, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { addRepoScan, getControlCenterData, type RepoScanRecord } from "@/lib/control-center";

const RepoScanHub = () => {
  const [repoInput, setRepoInput] = useState("vercel/next.js");
  const [isScanning, setIsScanning] = useState(false);
  const [scans, setScans] = useState<RepoScanRecord[]>([]);

  useEffect(() => {
    setScans(getControlCenterData().repoScans);
  }, []);

  const handleScan = async () => {
    setIsScanning(true);
    try {
      const scan = await addRepoScan(repoInput);
      setScans(getControlCenterData().repoScans);
      if (scan.scannedFiles > 0) {
        toast.success(`${scan.repo} scanned successfully.`);
      } else {
        toast.warning(`${scan.repo} saved as fallback NO-GO report. Check findings for fetch detail.`);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Scan failed";
      toast.error(message);
    } finally {
      setIsScanning(false);
    }
  };

  const latest = scans[0] || null;

  return (
    <div className="min-h-screen bg-[#03030e] text-indigo-50">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_18%_12%,rgba(99,102,241,0.16),transparent_28%),radial-gradient(circle_at_82%_15%,rgba(56,189,248,0.12),transparent_25%),radial-gradient(circle_at_50%_75%,rgba(236,72,153,0.08),transparent_30%)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/75">VibeAudit Chrome Extension</p>
            <h1 className="font-display text-4xl font-bold tracking-tight">GitHub Repo Scan Hub</h1>
            <p className="mt-2 max-w-2xl text-indigo-100/60">
              Run the same baseline GitHub hygiene checks from the web app and push results into the central dashboard.
            </p>
          </div>
          <Link to="/dashboard">
            <Button className="bg-gradient-to-r from-indigo-500 to-cyan-500 text-white hover:from-indigo-400 hover:to-cyan-400">
              Open Control Center
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-3xl border border-indigo-300/20 bg-[#09081c]/80 p-6 shadow-[0_20px_80px_rgba(45,12,97,0.35)] backdrop-blur-md">
            <div className="mb-4 flex items-center gap-2 text-cyan-300">
              <Github className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-[0.25em]">Repository Target</span>
            </div>
            <input
              value={repoInput}
              onChange={(event) => setRepoInput(event.target.value)}
              placeholder="owner/repo or https://github.com/owner/repo"
              className="h-14 w-full rounded-2xl border border-indigo-300/20 bg-[#050414] px-4 text-sm text-indigo-50 outline-none transition focus:border-cyan-300/40"
            />
            <div className="mt-4 rounded-2xl border border-indigo-300/15 bg-[#070617] p-4 text-sm text-indigo-100/55">
              Checks include CI presence, tests, license, SECURITY.md, Dependabot, committed .env files, and sampled secret-pattern scanning.
            </div>
            <Button
              onClick={handleScan}
              disabled={isScanning}
              className="mt-5 w-full gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white hover:from-indigo-400 hover:to-cyan-400"
            >
              <Radar className={`h-4 w-4 ${isScanning ? "animate-spin" : ""}`} />
              {isScanning ? "Scanning Repository" : "Run GitHub Scan"}
            </Button>
          </section>

          <section className="rounded-3xl border border-indigo-300/20 bg-[#09081c]/75 p-6 backdrop-blur-md">
            <div className="mb-4 flex items-center gap-2 text-cyan-300">
              <Shield className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-[0.25em]">Latest Scan</span>
            </div>
            {latest ? (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl font-semibold">{latest.repo}</h2>
                    <p className="mt-1 text-sm text-indigo-100/55">Default branch: {latest.defaultBranch} · {latest.scannedFiles.toLocaleString()} files indexed</p>
                  </div>
                  <span className={`rounded-full border px-3 py-1 font-mono text-xs ${latest.verdict === "GO" ? "border-cyan-300/35 bg-cyan-300/10 text-cyan-200" : "border-rose-300/35 bg-rose-300/10 text-rose-200"}`}>
                    {latest.verdict}
                  </span>
                </div>
                <div className="rounded-2xl border border-indigo-300/15 bg-[#070617] p-5">
                  <p className="font-mono text-xs uppercase text-indigo-100/45">Readiness score</p>
                  <div className="mt-3 flex items-end gap-3">
                    <span className="font-display text-5xl font-bold text-cyan-300">{latest.score}</span>
                    <span className="pb-2 font-mono text-xs uppercase tracking-[0.25em] text-indigo-100/45">out of 100</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-indigo-300/15 bg-[#070617] p-5">
                  <p className="font-mono text-xs uppercase text-indigo-100/45">Top findings</p>
                  <div className="mt-3 space-y-2">
                    {latest.findings.map((finding) => (
                      <div key={finding} className="flex items-start gap-2 text-sm text-indigo-100/75">
                        <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                        {finding}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-indigo-100/55">Run a repository scan to populate the hub.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default RepoScanHub;