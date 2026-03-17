import { Shield, Upload, Play, Terminal, Github, Boxes, Activity } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuditEngine } from "@/hooks/useAuditEngine";
import ReadinessMeter from "@/components/dashboard/ReadinessMeter";
import RiskBreakdown from "@/components/dashboard/RiskBreakdown";
import IssuePanel from "@/components/dashboard/IssuePanel";
import ScanStats from "@/components/dashboard/ScanStats";
import RepoScanCharts from "@/components/dashboard/RepoScanCharts";
import { Link } from "react-router-dom";
import dashboardBanner from "@/assets/hero-bg.jpg";
import { getControlCenterData } from "@/lib/control-center";

const Dashboard = () => {
  const { result, isScanning, scanProgress, runAudit } = useAuditEngine();
  const [controlData] = useState(() => getControlCenterData());
  const stars = Array.from({ length: 96 }, (_, i) => i);
  const glowStars = Array.from({ length: 18 }, (_, i) => i);
  const latestRepoScan = controlData.repoScans[0];
  const averageRepoScore = controlData.repoScans.length
    ? Math.round(controlData.repoScans.reduce((sum, scan) => sum + scan.score, 0) / controlData.repoScans.length)
    : 0;
  const connectedSurfaces = [
    { label: "Chrome Scans", status: "Live", icon: Github, href: "/repo-scans", tone: "text-cyan-200" },
    { label: "VS Code", status: "Pending", icon: Activity, href: "/editor", tone: "text-indigo-100/55" },
    { label: "CLI", status: "Pending", icon: Terminal, href: "/dashboard", tone: "text-indigo-100/55" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#02020b] text-foreground">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_14%,rgba(99,102,241,0.2),transparent_34%),radial-gradient(circle_at_80%_12%,rgba(56,189,248,0.16),transparent_30%),radial-gradient(circle_at_50%_88%,rgba(29,78,216,0.12),transparent_46%)]" />
        <div className="absolute inset-0 opacity-15 [background:linear-gradient(rgba(99,102,241,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.2)_1px,transparent_1px)] [background-size:110px_110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent_0%,rgba(2,2,11,0.68)_50%,rgba(2,2,11,0.97)_100%)]" />
        <div className="absolute -left-24 top-[-170px] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.3)_0%,rgba(79,70,229,0.12)_28%,rgba(8,4,28,0)_72%)] blur-sm" />
        <div className="absolute right-[-240px] top-[50px] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(30,58,138,0.06)_40%,rgba(2,2,11,0)_72%)]" />
        {stars.map((star) => (
          <motion.span
            key={star}
            className="absolute rounded-full bg-indigo-100/90"
            style={{
              left: `${(star * 19 + 7) % 100}%`,
              top: `${(star * 31 + 11) % 100}%`,
              width: `${star % 7 === 0 ? 2 : 1}px`,
              height: `${star % 7 === 0 ? 2 : 1}px`,
            }}
            animate={{
              opacity: [0.14, 0.9, 0.14],
              scale: [1, 1.35, 1],
            }}
            transition={{
              duration: 3.8 + (star % 9),
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}
        {glowStars.map((star) => (
          <motion.span
            key={`glow-${star}`}
            className="absolute h-1.5 w-1.5 rounded-full bg-cyan-200/95"
            style={{
              left: `${(star * 37 + 16) % 100}%`,
              top: `${(star * 43 + 6) % 100}%`,
              boxShadow: "0 0 18px rgba(56, 189, 248, 0.9), 0 0 34px rgba(129, 140, 248, 0.6)",
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.9, 1],
            }}
            transition={{
              duration: 2.2 + (star % 4),
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative min-h-screen">
        {/* Header */}
        <header className="border-b border-indigo-400/20 bg-[#080718]/70 backdrop-blur-xl">
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-300/40 bg-indigo-300/15 shadow-[0_0_20px_rgba(129,140,248,0.4)]">
                <Shield className="h-4 w-4 text-indigo-100" />
              </div>
              <span className="text-sm font-bold font-display tracking-wide text-indigo-50">VibeAudit</span>
            </Link>
            <nav className="hidden items-center gap-8 text-sm text-indigo-200/75 md:flex">
              <a href="#" className="transition-colors hover:text-indigo-100">Features</a>
              <a href="#" className="transition-colors hover:text-indigo-100">How it works</a>
              <a href="#" className="transition-colors hover:text-indigo-100">Capabilities</a>
            </nav>
            <div className="flex items-center gap-2">
              <Link to="/repo-scans">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden gap-2 border border-indigo-300/20 bg-indigo-300/5 text-xs font-mono text-indigo-100 hover:bg-indigo-300/10 md:flex"
                >
                  <Github className="h-3.5 w-3.5" />
                  Repo Scans
                </Button>
              </Link>
              <Link to="/editor">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden gap-2 border border-indigo-300/20 bg-indigo-300/5 text-xs font-mono text-indigo-100 hover:bg-indigo-300/10 sm:flex"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  Editor View
                </Button>
              </Link>
              <Button
                onClick={runAudit}
                size="sm"
                className="bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 text-xs font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.45)] hover:from-indigo-400 hover:to-cyan-400"
              >
                Run Audit
              </Button>
            </div>
          </div>
        </header>

        <main className="container relative z-10 mx-auto max-w-7xl px-6 py-10">
          <div className="pointer-events-none absolute left-1/2 top-40 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-300/20" />
          <div className="pointer-events-none absolute left-1/2 top-40 h-[980px] w-[980px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-400/10" />
          <div className="pointer-events-none absolute left-1/2 top-40 h-[1180px] w-[1180px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/10" />
          <section className="mb-10 space-y-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-indigo-300/20 bg-[#0a0920]/70 p-5 backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-indigo-100/45">Extension Runs</p>
                <p className="mt-3 font-display text-4xl font-bold text-cyan-300">{controlData.repoScans.length}</p>
                <p className="mt-2 text-sm text-indigo-100/55">Chrome extension scans received for release review.</p>
              </div>
              <div className="rounded-2xl border border-indigo-300/20 bg-[#0a0920]/70 p-5 backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-indigo-100/45">Repo Scans</p>
                <p className="mt-3 font-display text-4xl font-bold text-cyan-300">{controlData.repoScans.length}</p>
                <p className="mt-2 text-sm text-indigo-100/55">GitHub scans received from the extension workflow.</p>
              </div>
              <div className="rounded-2xl border border-indigo-300/20 bg-[#0a0920]/70 p-5 backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-indigo-100/45">Average Scan Score</p>
                <p className="mt-3 font-display text-4xl font-bold text-cyan-300">{averageRepoScore || "--"}</p>
                <p className="mt-2 text-sm text-indigo-100/55">Current baseline across Chrome-driven repo audits.</p>
              </div>
              <div className="rounded-2xl border border-indigo-300/20 bg-[#0a0920]/70 p-5 backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-indigo-100/45">Connected Surfaces</p>
                <p className="mt-3 font-display text-4xl font-bold text-cyan-300">1/3</p>
                <p className="mt-2 text-sm text-indigo-100/55">Chrome is live. VS Code and CLI are ready for your integration.</p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl border border-indigo-300/20 bg-[#0a0920]/70 p-6 shadow-[0_20px_80px_rgba(45,12,97,0.35)] backdrop-blur-md">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-300/75">Latest Chrome Extension Scan</p>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-indigo-50">{latestRepoScan?.repo ?? "No repository scanned yet"}</h2>
                  </div>
                  <Link to="/repo-scans">
                    <Button variant="outline" className="border-indigo-300/30 bg-indigo-300/5 text-indigo-100 hover:bg-indigo-300/10">
                      Open Scan Hub
                    </Button>
                  </Link>
                </div>
                {latestRepoScan ? (
                  <div className="space-y-4">
                    <p className="text-sm text-indigo-100/60">Brief extension findings from the latest GitHub audit run.</p>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-indigo-300/15 bg-[#070617] p-4">
                        <p className="font-mono text-[10px] uppercase text-indigo-100/45">Default Branch</p>
                        <p className="mt-2 text-sm text-indigo-50">{latestRepoScan.defaultBranch}</p>
                      </div>
                      <div className="rounded-2xl border border-indigo-300/15 bg-[#070617] p-4">
                        <p className="font-mono text-[10px] uppercase text-indigo-100/45">Files Scanned</p>
                        <p className="mt-2 text-sm text-indigo-50">{latestRepoScan.scannedFiles.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {latestRepoScan.findings.slice(0, 5).map((finding) => (
                        <span key={finding} className="rounded-full border border-indigo-300/20 bg-indigo-300/10 px-3 py-1 text-xs text-indigo-100/80">
                          {finding}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-indigo-100/55">Run your first scan from the Chrome extension to populate this surface.</p>
                )}
              </div>

              <div className="rounded-3xl border border-indigo-300/20 bg-[#0a0920]/70 p-6 shadow-[0_20px_80px_rgba(45,12,97,0.35)] backdrop-blur-md">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-300/75">Integration Status</p>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-indigo-50">Tool Surfaces</h2>
                  </div>
                  <Boxes className="h-5 w-5 text-cyan-300" />
                </div>
                <div className="space-y-3">
                  {connectedSurfaces.map((surface) => (
                    <Link
                      key={surface.label}
                      to={surface.href}
                      className="flex items-center justify-between rounded-2xl border border-indigo-300/15 bg-[#070617] px-4 py-3 transition hover:border-indigo-300/25 hover:bg-indigo-300/10"
                    >
                      <div className="flex items-center gap-3">
                        <surface.icon className={`h-4 w-4 ${surface.tone}`} />
                        <span className="text-sm text-indigo-50">{surface.label}</span>
                      </div>
                      <span className={`font-mono text-xs ${surface.status === "Live" ? "text-cyan-300" : "text-indigo-100/45"}`}>
                        {surface.status}
                      </span>
                    </Link>
                  ))}
                </div>
                {latestRepoScan && (
                  <div className="mt-5 rounded-2xl border border-indigo-300/15 bg-[#070617] p-4">
                    <p className="font-mono text-[10px] uppercase text-indigo-100/45">Latest Chrome Scan</p>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm text-indigo-50">{latestRepoScan.repo}</p>
                        <p className="text-xs text-indigo-100/45">{latestRepoScan.scannedFiles.toLocaleString()} files · {latestRepoScan.defaultBranch}</p>
                      </div>
                      <span className={`rounded-full border px-3 py-1 font-mono text-xs ${latestRepoScan.verdict === "GO" ? "border-cyan-300/35 bg-cyan-300/10 text-cyan-200" : "border-rose-300/35 bg-rose-300/10 text-rose-200"}`}>
                        {latestRepoScan.score} {latestRepoScan.verdict}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
          {/* Scan Trigger */}
          {!result && !isScanning && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative flex flex-col items-center justify-center gap-6 pb-24 pt-8"
            >
              <div className="mb-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-1 font-mono text-xs text-indigo-200">
                VIBEAUDIT ENGINE - ONLINE
              </div>
              <h1 className="mt-2 text-center font-display text-4xl font-bold tracking-tight text-slate-100 md:text-6xl">
                <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">VibeAudit</span> Mission Control
              </h1>
              <p className="max-w-3xl text-center text-sm text-indigo-100/65 md:text-2xl">
                Scan your codebase, surface critical issues, and get a production readiness verdict before launch.
              </p>
              <div className="group relative mb-8 w-full max-w-3xl overflow-hidden rounded-3xl border border-indigo-400/20 bg-[#0a0920]/70 shadow-[0_20px_90px_rgba(76,29,149,0.5)] backdrop-blur-xl">
                <img
                  src={dashboardBanner}
                  alt="Dashboard Banner"
                  className="h-[210px] w-full object-cover opacity-35 saturate-50 brightness-[0.65] transition-all duration-700 group-hover:scale-[1.02] group-hover:opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070615]/98 via-[#070615]/55 to-[#070615]/20" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_10%,rgba(56,189,248,0.2),transparent_24%)]" />
                <div className="absolute bottom-5 left-6 right-6 rounded-2xl border border-indigo-300/20 bg-[#09081d]/75 p-4 shadow-[0_10px_40px_rgba(45,12,97,0.6)]">
                  <p className="mb-2 font-mono text-xs text-indigo-300">&gt; vibeaudit.scan // ORBIT-01</p>
                  <p className="text-sm text-indigo-100/55">Run a full repository scan to generate your risk report...</p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-indigo-100/45">security, compliance, quality, and release readiness</span>
                    <Button className="h-8 bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 text-xs text-white hover:from-indigo-400 hover:to-cyan-400">
                      Run VibeAudit
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                <span className="rounded-full border border-indigo-300/20 bg-indigo-300/10 px-3 py-1 text-indigo-200/80">Dependency vulnerability scan</span>
                <span className="rounded-full border border-indigo-300/20 bg-indigo-300/10 px-3 py-1 text-indigo-200/80">Secrets detection</span>
                <span className="rounded-full border border-indigo-300/20 bg-indigo-300/10 px-3 py-1 text-indigo-200/80">Compliance checks</span>
                <span className="rounded-full border border-indigo-300/20 bg-indigo-300/10 px-3 py-1 text-indigo-200/80">Production GO or NO-GO</span>
              </div>
              <div className="mt-2 flex gap-3">
                <Button
                  onClick={runAudit}
                  className="gap-2 border border-indigo-300/45 bg-indigo-300/12 font-mono text-xs text-indigo-50 shadow-[0_0_24px_rgba(129,140,248,0.32)] hover:bg-indigo-300/25"
                >
                  <Play className="h-3.5 w-3.5" />
                  Scan Demo Project
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 border-indigo-300/35 bg-indigo-300/5 font-mono text-xs text-indigo-100 hover:bg-indigo-300/15"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Upload Repo
                </Button>
              </div>
            </motion.div>
          )}

          {/* Scanning Progress */}
          {isScanning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center gap-6 py-32"
            >
              <div className="flex h-16 w-16 animate-pulse items-center justify-center rounded-2xl border border-indigo-300/30 bg-indigo-300/10 shadow-[0_0_24px_rgba(129,140,248,0.25)]">
                <Shield className="h-8 w-8 text-indigo-100" />
              </div>
              <div className="w-80 space-y-2 rounded-xl border border-indigo-300/30 bg-[#09081d]/70 p-4 backdrop-blur-md">
                <Progress value={scanProgress} className="h-2 bg-indigo-950/90" />
                <p className="text-center text-xs font-mono text-indigo-100/90">
                  Scanning... {scanProgress}%
                </p>
              </div>
              <div className="space-y-1 text-center font-mono text-xs text-indigo-100/60">
                <p className={scanProgress > 20 ? "text-indigo-100" : ""}>
                  {scanProgress > 20 ? "✓" : "○"} Analyzing dependencies...
                </p>
                <p className={scanProgress > 45 ? "text-indigo-100" : ""}>
                  {scanProgress > 45 ? "✓" : "○"} Scanning for secrets...
                </p>
                <p className={scanProgress > 65 ? "text-indigo-100" : ""}>
                  {scanProgress > 65 ? "✓" : "○"} Checking compliance...
                </p>
                <p className={scanProgress > 85 ? "text-indigo-100" : ""}>
                  {scanProgress > 85 ? "✓" : "○"} Generating risk graph...
                </p>
              </div>
            </motion.div>
          )}

          {/* Results */}
          {result && !isScanning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Stats bar */}
              <div className="rounded-2xl border border-indigo-300/20 bg-[#0a0920]/65 p-4 shadow-[0_20px_70px_rgba(45,12,97,0.45)] backdrop-blur-md">
                <ScanStats result={result} />
              </div>

              {/* Main grid */}
              <div className="grid lg:grid-cols-5 gap-6">
                {/* Left: Meter + Risk */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex justify-center rounded-2xl border border-indigo-300/20 bg-[#0a0920]/70 p-6 shadow-[0_20px_80px_rgba(45,12,97,0.45)] backdrop-blur-md">
                    <ReadinessMeter score={result.vibeScore} goNoGo={result.goNoGo} />
                  </div>
                  <div className="rounded-2xl border border-indigo-300/20 bg-[#0a0920]/70 p-1 backdrop-blur-md">
                    <RiskBreakdown categories={result.categories} />
                  </div>
                </div>

                {/* Right: Issues */}
                <div className="lg:col-span-3">
                  <div className="rounded-2xl border border-indigo-300/20 bg-[#0a0920]/70 p-1 shadow-[0_20px_80px_rgba(45,12,97,0.45)] backdrop-blur-md">
                    <IssuePanel issues={result.issues} />
                  </div>
                </div>
              </div>

              <RepoScanCharts result={result} />

              {result.repoFetchReport && (
                <div className="rounded-2xl border border-indigo-300/20 bg-[#0a0920]/70 p-5 shadow-[0_20px_70px_rgba(45,12,97,0.45)] backdrop-blur-md">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-indigo-100/70">Full Fetch Report</h3>
                    <span className={`rounded-full border px-3 py-1 font-mono text-xs ${result.repoFetchReport.fetchStatus === "failed" ? "border-rose-300/35 bg-rose-300/10 text-rose-200" : result.repoFetchReport.fetchStatus === "partial" ? "border-amber-300/35 bg-amber-300/10 text-amber-200" : "border-cyan-300/35 bg-cyan-300/10 text-cyan-200"}`}>
                      {result.repoFetchReport.fetchStatus.toUpperCase()}
                    </span>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-xl border border-indigo-300/15 bg-[#070617] p-3">
                      <p className="font-mono text-[10px] uppercase text-indigo-100/45">Repository</p>
                      <p className="mt-1 text-xs text-indigo-50">{result.repoFetchReport.repository}</p>
                    </div>
                    <div className="rounded-xl border border-indigo-300/15 bg-[#070617] p-3">
                      <p className="font-mono text-[10px] uppercase text-indigo-100/45">Branch Used</p>
                      <p className="mt-1 text-xs text-indigo-50">{result.repoFetchReport.branchUsed}</p>
                    </div>
                    <div className="rounded-xl border border-indigo-300/15 bg-[#070617] p-3">
                      <p className="font-mono text-[10px] uppercase text-indigo-100/45">Blob / Directory Count</p>
                      <p className="mt-1 text-xs text-indigo-50">{result.repoFetchReport.scannedBlobCount} / {result.repoFetchReport.scannedDirectoryCount}</p>
                    </div>
                    <div className="rounded-xl border border-indigo-300/15 bg-[#070617] p-3">
                      <p className="font-mono text-[10px] uppercase text-indigo-100/45">Source</p>
                      <p className="mt-1 text-xs text-indigo-50">{result.repoFetchReport.treeSource}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-indigo-100/65">{result.repoFetchReport.detail}</p>
                </div>
              )}

              {/* Re-scan */}
              <div className="flex justify-center pt-4">
                <Button
                  onClick={runAudit}
                  variant="outline"
                  className="gap-2 border-indigo-300/40 bg-indigo-300/10 font-mono text-xs text-indigo-100 hover:bg-indigo-300/20"
                >
                  <Play className="h-3.5 w-3.5" />
                  Re-scan
                </Button>
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
