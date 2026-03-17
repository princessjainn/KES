const ROOT_ID = "vibeaudit-root";
const EDITOR_URL = "http://localhost:8080/editor";
const GITHUB_API = "https://api.github.com";
const MAX_SAMPLED_BLOBS = 12;
const scanCache = new Map();
let activeScanKey = "";
let routeObserverInitialized = false;

function parseRepoFromPath(pathname) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length < 2) {
    return null;
  }

  const [owner, repo] = segments;
  const blockedOwners = new Set([
    "orgs",
    "settings",
    "notifications",
    "pulls",
    "issues",
    "marketplace",
    "explore",
    "features",
    "sponsors",
    "login",
    "signup",
    "about",
    "site",
    "topics",
    "collections"
  ]);

  const normalizedRepo = repo.replace(/\.git$/i, "");
  if (!owner || !normalizedRepo || blockedOwners.has(owner.toLowerCase())) {
    return null;
  }

  return { owner, repo: normalizedRepo };
}

function isLikelyRepoPage() {
  const repoInfo = parseRepoFromPath(window.location.pathname);
  if (!repoInfo) {
    return null;
  }
  return repoInfo;
}

function getRoot() {
  let root = document.getElementById(ROOT_ID);
  if (!root) {
    root = document.createElement("div");
    root.id = ROOT_ID;
    document.body.appendChild(root);
  }
  return root;
}

function clearUi() {
  const root = document.getElementById(ROOT_ID);
  if (root) {
    root.remove();
  }
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderScanning(repoFullName) {
  const root = getRoot();
  root.innerHTML = `
    <section class="vibeaudit-toast vibeaudit-scanning">
      <div class="vibeaudit-title">🛰️ VibeAudit</div>
      <div class="vibeaudit-text">Scanning ${escapeHtml(repoFullName)}...</div>
    </section>
  `;
}

function renderGo(result) {
  const root = getRoot();
  root.innerHTML = `
    <section class="vibeaudit-card vibeaudit-go">
      <div class="vibeaudit-title">🟢 VibeAudit: GO</div>
      <div class="vibeaudit-text">Score: ${result.score} · Production ready · ${result.scannedFiles || 0} files</div>
      <ul class="vibeaudit-findings">
        ${(result.findings?.length ? result.findings.slice(0, 3) : ["Baseline checks passed"]).map((finding) => `<li>${escapeHtml(finding)}</li>`).join("")}
      </ul>
      <button type="button" class="vibeaudit-cta">View Report →</button>
    </section>
  `;

  const cta = root.querySelector(".vibeaudit-cta");
  if (cta) {
    cta.addEventListener("click", () => {
      const reportUrl = buildReportUrl({
        repo: result.repoFullName || "",
        score: result.score,
        status: result.status,
        findings: (result.findings?.length ? result.findings : ["Baseline checks passed"]).slice(0, 8),
      });
      window.open(reportUrl.toString(), "_blank", "noopener,noreferrer");
    });
  }
}

function renderNoGo(result, repoInfo) {
  const root = getRoot();
  root.innerHTML = `
    <section class="vibeaudit-card vibeaudit-no-go">
      <div class="vibeaudit-title">🔴 VibeAudit: NO-GO</div>
      <div class="vibeaudit-text">Score: ${result.score} · ${result.scannedFiles || 0} files</div>
      <ul class="vibeaudit-findings">
        ${result.findings.slice(0, 3).map((finding) => `<li>${escapeHtml(finding)}</li>`).join("")}
      </ul>
      <button type="button" class="vibeaudit-cta">View Report →</button>
    </section>
  `;

  const cta = root.querySelector(".vibeaudit-cta");
  if (cta) {
    cta.addEventListener("click", () => {
      const reportUrl = buildReportUrl({
        repo: `${repoInfo.owner}/${repoInfo.repo}`,
        score: result.score,
        status: result.status,
        findings: result.findings.slice(0, 8),
      });
      window.open(reportUrl.toString(), "_blank", "noopener,noreferrer");
    });
  }
}

function buildReportUrl({ repo, score, status, findings }) {
  const reportUrl = new URL(EDITOR_URL);
  reportUrl.searchParams.set("repo", repo);
  reportUrl.searchParams.set("githubUrl", window.location.href);
  reportUrl.searchParams.set("score", String(score));
  reportUrl.searchParams.set("status", status);
  reportUrl.searchParams.set("findings", findings.join(" | "));
  reportUrl.searchParams.set("autoScan", "1");
  reportUrl.searchParams.set("focus", "fix");
  return reportUrl;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json"
    }
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`${response.status} ${response.statusText}: ${text.slice(0, 160)}`);
  }

  return response.json();
}

function uniqueStrings(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function hasAnyPath(paths, regexes) {
  return paths.some((path) => regexes.some((regex) => regex.test(path)));
}

function decodeBase64(base64Value) {
  try {
    const normalized = base64Value.replaceAll("\n", "");
    return atob(normalized);
  } catch {
    return "";
  }
}

async function scanForHighRiskSecrets(owner, repo, blobs) {
  const riskyRegexes = [
    /(?:api|auth|access|secret|private)[_-]?(?:key|token)["'\s:=]{1,12}[A-Za-z0-9_\-]{12,}/i,
    /AKIA[0-9A-Z]{16}/,
    /-----BEGIN (?:RSA|EC|OPENSSH|PRIVATE) KEY-----/
  ];

  let highRiskCount = 0;
  const findings = [];

  for (const blob of blobs.slice(0, MAX_SAMPLED_BLOBS)) {
    if (!blob.sha) {
      continue;
    }

    try {
      const blobData = await fetchJson(`${GITHUB_API}/repos/${owner}/${repo}/git/blobs/${blob.sha}`);
      const decoded = decodeBase64(blobData.content || "");
      const hasSecret = riskyRegexes.some((regex) => regex.test(decoded));
      if (hasSecret) {
        highRiskCount += 1;
        findings.push(`Potential secret pattern found in ${blob.path}`);
      }
    } catch {
      continue;
    }
  }

  return { highRiskCount, findings };
}

async function fetchFromGitTree(owner, repo, treeRef) {
  const tree = await fetchJson(`${GITHUB_API}/repos/${owner}/${repo}/git/trees/${encodeURIComponent(treeRef)}?recursive=1`);
  const rawBlobs = (tree.tree || []).filter((node) => node.type === "blob");
  if (!rawBlobs.length) {
    throw new Error(`Tree ${treeRef} returned no file blobs`);
  }
  return rawBlobs;
}

async function fetchFromContentsRecursive(owner, repo, branch) {
  const queue = [""];
  const blobs = [];
  let requestCount = 0;
  const maxRequests = 40;

  while (queue.length > 0 && requestCount < maxRequests) {
    const currentPath = queue.shift() || "";
    const endpoint = currentPath
      ? `${GITHUB_API}/repos/${owner}/${repo}/contents/${currentPath}?ref=${encodeURIComponent(branch)}`
      : `${GITHUB_API}/repos/${owner}/${repo}/contents?ref=${encodeURIComponent(branch)}`;

    const payload = await fetchJson(endpoint);
    requestCount += 1;

    if (!Array.isArray(payload)) {
      continue;
    }

    for (const node of payload) {
      if (node.type === "dir") {
        queue.push(node.path);
      } else if (node.type === "file") {
        blobs.push({ path: node.path, size: node.size, sha: node.sha });
      }
    }
  }

  if (!blobs.length) {
    throw new Error("Recursive contents scan returned no files");
  }

  return blobs;
}

async function fetchRepositoryBlobs(owner, repo, defaultBranch) {
  const branchCandidates = uniqueStrings([defaultBranch, "main", "master"]);
  let lastError = "Failed to fetch repository blobs";

  for (const branch of branchCandidates) {
    try {
      const blobs = await fetchFromGitTree(owner, repo, branch);
      return {
        rawBlobs: blobs,
        branchUsed: branch,
      };
    } catch (error) {
      lastError = String(error instanceof Error ? error.message : error);
    }

    try {
      const branchMeta = await fetchJson(`${GITHUB_API}/repos/${owner}/${repo}/branches/${encodeURIComponent(branch)}`);
      const sha = branchMeta?.commit?.sha;
      if (!sha) {
        continue;
      }
      const blobs = await fetchFromGitTree(owner, repo, sha);
      return {
        rawBlobs: blobs,
        branchUsed: branch,
      };
    } catch (error) {
      lastError = String(error instanceof Error ? error.message : error);
    }
  }

  try {
    const blobs = await fetchFromContentsRecursive(owner, repo, defaultBranch);
    return {
      rawBlobs: blobs,
      branchUsed: defaultBranch,
    };
  } catch (error) {
    lastError = String(error instanceof Error ? error.message : error);
  }

  throw new Error(lastError);
}

async function performRepoScan(owner, repo) {
  const repoMeta = await fetchJson(`${GITHUB_API}/repos/${owner}/${repo}`);
  const defaultBranch = repoMeta.default_branch || "main";
  const fetched = await fetchRepositoryBlobs(owner, repo, defaultBranch);
  const rawBlobs = fetched.rawBlobs;
  const paths = rawBlobs.map((node) => String(node.path || "").toLowerCase());

  let score = 50;
  const findings = [];

  const hasCi = hasAnyPath(paths, [/^\.github\/workflows\/.+\.(yml|yaml)$/]);
  const hasTests = hasAnyPath(paths, [/(^|\/)(test|tests|__tests__)\//, /(^|\/)vitest\.config\./, /(^|\/)jest\.config\./]);
  const hasLicense = hasAnyPath(paths, [/^license$/, /^license\./]);
  const hasSecurityPolicy = hasAnyPath(paths, [/^security\.md$/, /^\.github\/security\.md$/]);
  const hasDependabot = hasAnyPath(paths, [/^\.github\/dependabot\.ya?ml$/]);
  const hasCodeQl = hasAnyPath(paths, [/codeql/i]);
  const hasLintConfig = hasAnyPath(paths, [/eslint/, /\.prettierrc/, /tsconfig\.json$/]);
  const hasDocker = hasAnyPath(paths, [/dockerfile$/, /docker-compose\.ya?ml$/]);
  const hasEnvCommitted = hasAnyPath(paths, [/(^|\/)\.env(\.|$)/]);

  if (hasCi) score += 12;
  else {
    score -= 16;
    findings.push("Missing CI workflow in .github/workflows");
  }

  if (hasTests) score += 10;
  else {
    score -= 12;
    findings.push("No test directory or test config found");
  }

  if (hasLicense) score += 8;
  else {
    score -= 8;
    findings.push("No license file detected");
  }

  if (hasSecurityPolicy) score += 8;
  else findings.push("No SECURITY.md policy found");

  if (hasDependabot) score += 7;
  else findings.push("Dependabot config is missing");

  if (hasCodeQl) score += 6;
  if (hasLintConfig) score += 4;
  if (hasDocker) score += 3;

  if (hasEnvCommitted) {
    score -= 18;
    findings.push("Potentially committed .env file found");
  }

  const candidateBlobs = rawBlobs.filter((blob) => {
    const lower = (blob.path || "").toLowerCase();
    const isTextLike = /\.(ts|tsx|js|jsx|mjs|cjs|py|java|go|rb|php|json|yaml|yml|env|toml|ini|md)$/i.test(lower);
    return isTextLike && typeof blob.size === "number" && blob.size < 120000;
  });

  const secretScan = await scanForHighRiskSecrets(owner, repo, candidateBlobs);
  if (secretScan.highRiskCount > 0) {
    score -= secretScan.highRiskCount * 22;
    findings.push(...secretScan.findings);
  }

  const boundedScore = Math.max(1, Math.min(100, Math.round(score)));
  const hasHighRisk = secretScan.highRiskCount > 0 || hasEnvCommitted;
  const status = boundedScore >= 75 && !hasHighRisk ? "GO" : "NO-GO";

  return {
    score: boundedScore,
    status,
    findings: findings.length ? findings : ["Baseline checks passed"],
    scannedFiles: rawBlobs.length,
    defaultBranch: fetched.branchUsed || defaultBranch,
    repoFullName: `${owner}/${repo}`
  };
}

async function scanRepo(owner, repo) {
  const cacheKey = `${owner}/${repo}`;
  const cached = scanCache.get(cacheKey);
  const now = Date.now();
  if (cached && now - cached.timestamp < 4 * 60 * 1000) {
    return cached.result;
  }

  const result = await performRepoScan(owner, repo);
  scanCache.set(cacheKey, { result, timestamp: now });
  return result;
}

async function runForCurrentRoute() {
  const repoInfo = isLikelyRepoPage();
  if (!repoInfo) {
    clearUi();
    return;
  }

  const scanKey = `${repoInfo.owner}/${repoInfo.repo}`;
  activeScanKey = scanKey;
  renderScanning(scanKey);

  try {
    const result = await scanRepo(repoInfo.owner, repoInfo.repo);
    if (activeScanKey !== scanKey) {
      return;
    }

    if (result.status === "GO") {
      renderGo(result);
      return;
    }

    renderNoGo(result, repoInfo);
  } catch (error) {
    if (activeScanKey !== scanKey) {
      return;
    }

    renderNoGo(
      {
        score: 30,
        status: "NO-GO",
        findings: [
          "Scan failed or API rate limit reached",
          "Try again in a minute or use an authenticated GitHub token flow",
          String(error instanceof Error ? error.message : error).slice(0, 160)
        ]
      },
      repoInfo
    );
  }
}

function installRouteListeners() {
  if (routeObserverInitialized) {
    return;
  }

  routeObserverInitialized = true;
  let lastHref = window.location.href;
  let scanTimer = null;

  const scheduleScan = () => {
    window.clearTimeout(scanTimer);
    scanTimer = window.setTimeout(() => {
      if (window.location.href !== lastHref) {
        lastHref = window.location.href;
      }
      runForCurrentRoute();
    }, 180);
  };

  const originalPushState = history.pushState;
  history.pushState = function pushStateProxy(...args) {
    originalPushState.apply(this, args);
    scheduleScan();
  };

  const originalReplaceState = history.replaceState;
  history.replaceState = function replaceStateProxy(...args) {
    originalReplaceState.apply(this, args);
    scheduleScan();
  };

  window.addEventListener("popstate", scheduleScan);
  window.addEventListener("hashchange", scheduleScan);

  const observer = new MutationObserver(() => {
    if (window.location.href !== lastHref) {
      lastHref = window.location.href;
      scheduleScan();
    }
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });
}

installRouteListeners();
runForCurrentRoute();
