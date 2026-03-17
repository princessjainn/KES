export type ProductionVerdict = "GO" | "NO-GO";

export interface RepoScanRecord {
  id: string;
  repo: string;
  score: number;
  verdict: ProductionVerdict;
  findings: string[];
  scannedFiles: number;
  defaultBranch: string;
  checkedAt: string;
}

export interface ControlCenterData {
  repoScans: RepoScanRecord[];
}

const STORAGE_KEY = "vibeaudit-control-center";
const GITHUB_API = "https://api.github.com";
const MAX_SAMPLED_BLOBS = 10;

const DEFAULT_DATA: ControlCenterData = {
  repoScans: [
    {
      id: "seed-scan-1",
      repo: "octocat/Hello-World",
      score: 78,
      verdict: "GO",
      findings: [
        "CI workflow detected in .github/workflows",
        "Repository includes a license file",
        "No SECURITY.md policy found",
      ],
      scannedFiles: 1,
      defaultBranch: "master",
      checkedAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    },
  ],
};

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readStorage(): ControlCenterData {
  if (!canUseStorage()) {
    return DEFAULT_DATA;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return DEFAULT_DATA;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<ControlCenterData>;
    return {
      repoScans: parsed.repoScans ?? DEFAULT_DATA.repoScans,
    };
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return DEFAULT_DATA;
  }
}

function writeStorage(data: ControlCenterData) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getControlCenterData() {
  return readStorage();
}

export function seedControlCenterData() {
  return readStorage();
}

function generateId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function parseRepoInput(input: string) {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error("Enter a GitHub repository URL or owner/repo path.");
  }

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    const url = new URL(trimmed);
    const parts = url.pathname.split("/").filter(Boolean);
    if (parts.length < 2) {
      throw new Error("GitHub URL must include both owner and repository name.");
    }
    return {
      owner: parts[0],
      repo: parts[1].replace(/\.git$/i, ""),
    };
  }

  const parts = trimmed.split("/").filter(Boolean);
  if (parts.length !== 2) {
    throw new Error("Use owner/repo format, for example: vercel/next.js");
  }

  return {
    owner: parts[0],
    repo: parts[1].replace(/\.git$/i, ""),
  };
}

async function fetchJson<T>(url: string) {
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
  });

  if (!response.ok) {
    let detail = `${response.status} ${response.statusText}`;
    try {
      const payload = await response.json();
      if (payload?.message) {
        detail = `${detail} - ${payload.message}`;
      }
    } catch {
      // ignore json parse failure
    }
    throw new Error(`GitHub request failed: ${detail}`);
  }

  return (await response.json()) as T;
}

function uniqueStrings(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

async function fetchFromGitTree(owner: string, repo: string, treeRef: string) {
  const treeData = await fetchJson<{ tree?: Array<{ path: string; type: string; size?: number; sha?: string }> }>(
    `${GITHUB_API}/repos/${owner}/${repo}/git/trees/${encodeURIComponent(treeRef)}?recursive=1`
  );

  const blobs = (treeData.tree || []).filter((item) => item.type === "blob");
  if (!blobs.length) {
    throw new Error(`Tree ${treeRef} returned no file blobs.`);
  }

  return blobs;
}

async function fetchFromContentsRecursive(owner: string, repo: string, branch: string) {
  const queue = [""];
  const blobs: Array<{ path: string; size?: number; sha?: string }> = [];
  let requestCount = 0;
  const maxRequests = 40;

  while (queue.length > 0 && requestCount < maxRequests) {
    const currentPath = queue.shift() || "";
    const endpoint = currentPath
      ? `${GITHUB_API}/repos/${owner}/${repo}/contents/${currentPath}?ref=${encodeURIComponent(branch)}`
      : `${GITHUB_API}/repos/${owner}/${repo}/contents?ref=${encodeURIComponent(branch)}`;

    const payload = await fetchJson<any>(endpoint);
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
    throw new Error("Recursive contents scan returned no files.");
  }

  return {
    blobs,
    partial: queue.length > 0,
  };
}

async function fetchRepositoryBlobs(owner: string, repo: string) {
  const repoMeta = await fetchJson<{ default_branch?: string }>(`${GITHUB_API}/repos/${owner}/${repo}`);
  const defaultBranch = repoMeta.default_branch || "main";
  const branchCandidates = uniqueStrings([defaultBranch, "main", "master"]);
  let lastError = "Repository tree fetch failed";

  for (const branch of branchCandidates) {
    try {
      const blobs = await fetchFromGitTree(owner, repo, branch);
      return {
        blobs,
        defaultBranch,
      };
    } catch (error: any) {
      lastError = error?.message || String(error);
    }

    try {
      const branchMeta = await fetchJson<{ commit?: { sha?: string } }>(`${GITHUB_API}/repos/${owner}/${repo}/branches/${encodeURIComponent(branch)}`);
      const sha = branchMeta?.commit?.sha;
      if (!sha) {
        continue;
      }
      const blobs = await fetchFromGitTree(owner, repo, sha);
      return {
        blobs,
        defaultBranch,
      };
    } catch (error: any) {
      lastError = error?.message || String(error);
    }
  }

  try {
    const recursive = await fetchFromContentsRecursive(owner, repo, defaultBranch);
    return {
      blobs: recursive.blobs,
      defaultBranch,
    };
  } catch (error: any) {
    lastError = error?.message || String(error);
  }

  throw new Error(lastError);
}

function hasAnyPath(paths: string[], regexes: RegExp[]) {
  return paths.some((path) => regexes.some((regex) => regex.test(path)));
}

function decodeBase64(base64Value: string) {
  try {
    return atob(base64Value.replaceAll("\n", ""));
  } catch {
    return "";
  }
}

async function scanForSecrets(owner: string, repo: string, blobs: Array<{ path: string; sha?: string }>) {
  const riskyRegexes = [
    /(?:api|auth|access|secret|private)[_-]?(?:key|token)["'\s:=]{1,12}[A-Za-z0-9_\-]{12,}/i,
    /AKIA[0-9A-Z]{16}/,
    /-----BEGIN (?:RSA|EC|OPENSSH|PRIVATE) KEY-----/,
  ];

  const findings: string[] = [];
  let count = 0;

  for (const blob of blobs.slice(0, MAX_SAMPLED_BLOBS)) {
    if (!blob.sha) {
      continue;
    }

    try {
      const data = await fetchJson<{ content?: string }>(`${GITHUB_API}/repos/${owner}/${repo}/git/blobs/${blob.sha}`);
      const decoded = decodeBase64(data.content || "");
      if (riskyRegexes.some((regex) => regex.test(decoded))) {
        count += 1;
        findings.push(`Potential secret pattern found in ${blob.path}`);
      }
    } catch {
      continue;
    }
  }

  return { count, findings };
}

export async function addRepoScan(repoInput: string) {
  const { owner, repo } = parseRepoInput(repoInput);
  try {
    const fetched = await fetchRepositoryBlobs(owner, repo);
    const blobs = fetched.blobs;
    const defaultBranch = fetched.defaultBranch;
    const paths = blobs.map((item) => item.path.toLowerCase());
    const findings: string[] = [];
    let score = 55;

    const hasCi = hasAnyPath(paths, [/^\.github\/workflows\/.+\.(yml|yaml)$/]);
    const hasTests = hasAnyPath(paths, [/(^|\/)(test|tests|__tests__)\//, /vitest\.config\./, /jest\.config\./]);
    const hasLicense = hasAnyPath(paths, [/^license$/, /^license\./]);
    const hasSecurityPolicy = hasAnyPath(paths, [/^security\.md$/, /^\.github\/security\.md$/]);
    const hasDependabot = hasAnyPath(paths, [/^\.github\/dependabot\.ya?ml$/]);
    const hasDocker = hasAnyPath(paths, [/dockerfile$/, /docker-compose\.ya?ml$/]);
    const hasLintConfig = hasAnyPath(paths, [/eslint/, /prettier/, /tsconfig\.json$/]);
    const hasEnvCommitted = hasAnyPath(paths, [/(^|\/)\.env(\.|$)/]);

    if (hasCi) score += 10;
    else findings.push("Missing CI workflow in .github/workflows");

    if (hasTests) score += 10;
    else findings.push("No tests or test configuration detected");

    if (hasLicense) score += 8;
    else findings.push("Repository is missing a license file");

    if (hasSecurityPolicy) score += 8;
    else findings.push("No SECURITY.md policy found");

    if (hasDependabot) score += 7;
    else findings.push("Dependabot configuration is missing");

    if (hasDocker) score += 3;
    if (hasLintConfig) score += 4;

    if (hasEnvCommitted) {
      score -= 18;
      findings.push("Potentially committed .env file found");
    }

    const candidateBlobs = blobs.filter((blob) => {
      const lower = blob.path.toLowerCase();
      const textLike = /\.(ts|tsx|js|jsx|py|java|go|rb|php|json|yaml|yml|env|toml|ini|md)$/i.test(lower);
      return textLike && typeof blob.size === "number" && blob.size < 120000;
    });

    const secretScan = await scanForSecrets(owner, repo, candidateBlobs);
    if (secretScan.count > 0) {
      score -= secretScan.count * 20;
      findings.push(...secretScan.findings);
    }

    score = Math.max(1, Math.min(100, Math.round(score)));
    const verdict: ProductionVerdict = score >= 75 && !hasEnvCommitted && secretScan.count === 0 ? "GO" : "NO-GO";

    if (findings.length === 0) {
      findings.push("Baseline repository hygiene checks passed");
    }

    const scan: RepoScanRecord = {
      id: generateId("scan"),
      repo: `${owner}/${repo}`,
      score,
      verdict,
      findings: findings.slice(0, 8),
      scannedFiles: blobs.length,
      defaultBranch,
      checkedAt: new Date().toISOString(),
    };

    const current = readStorage();
    const next = {
      ...current,
      repoScans: [scan, ...current.repoScans.filter((item) => item.repo !== scan.repo)],
    };

    writeStorage(next);
    return scan;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown GitHub fetch error";
    const scan: RepoScanRecord = {
      id: generateId("scan"),
      repo: `${owner}/${repo}`,
      score: 34,
      verdict: "NO-GO",
      findings: [
        "Repository fetch failed from GitHub API",
        "Check repository visibility, spelling, and branch access",
        `Fetch detail: ${message}`,
      ],
      scannedFiles: 0,
      defaultBranch: "unknown",
      checkedAt: new Date().toISOString(),
    };

    const current = readStorage();
    const next = {
      ...current,
      repoScans: [scan, ...current.repoScans.filter((item) => item.repo !== scan.repo)],
    };

    writeStorage(next);
    return scan;
  }
}