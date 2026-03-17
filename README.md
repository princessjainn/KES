# VibeAudit Prototype

VibeAudit is a prototype release-readiness platform for repositories.
It currently ships as:

- A React web app (dashboard, scan hub, editor surface, auth screens)
- A Chrome extension that detects GitHub repositories and sends scan context to the dashboard

The core output is a production verdict:

- `GO` when repository hygiene and risk checks pass threshold
- `NO-GO` when critical gaps are detected

## Prototype Scope

This prototype focuses on repository-level signal quality and UX flow, not full enterprise-grade security scanning.

Current implemented checks include examples such as:

- Presence/absence of CI workflow
- Test config detection
- License and security policy presence
- Dependabot/code quality config presence
- Potential committed `.env` detection
- Simulated security/dependency/compliance findings for demo mode

## Product Surfaces

## 1) Web App

Main app routes:

- `/` Landing page
- `/signup` Sign-up screen
- `/signin` Sign-in screen
- `/repo-scans` Repository scan hub
- `/dashboard` Mission control dashboard
- `/editor` Editor integration view

Primary dashboard capabilities:

- Trigger audit run
- Visualize scan progress
- Show readiness score and `GO/NO-GO` verdict
- Display issue list, category breakdown, and chart surfaces
- Persist repository scan history in local storage control center

## 2) Chrome Extension

Extension behavior:

- Detects GitHub repository pages (`https://github.com/*`)
- Calls GitHub API to inspect repository metadata/tree
- Displays quick verdict status on-page
- Links users to dashboard report view

Default dashboard destination opened by extension:

- `http://localhost:8080/dashboard`

To change this, edit `DASHBOARD_URL` in `chrome-extension/content.js`.

## Tech Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS
- shadcn/ui + Radix UI primitives
- Framer Motion
- React Router DOM
- TanStack Query
- Recharts
- Vitest + Testing Library

## Local Setup

Prerequisites:

- Node.js 18+
- npm

Install and run:

```bash
git clone https://github.com/princessjainn/KES.git
cd KES
npm install
npm run dev
```

Default dev app URL:

- `http://localhost:8080`

## Available Scripts

- `npm run dev` Start Vite dev server
- `npm run build` Production build
- `npm run build:dev` Development-mode build
- `npm run preview` Preview production build
- `npm run lint` Run ESLint
- `npm run test` Run test suite once
- `npm run test:watch` Run tests in watch mode

## Load Chrome Extension (Prototype)

1. Open `chrome://extensions`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select folder `chrome-extension`
5. Reload extension after updates

## Prototype Data Flow

1. User opens GitHub repo page
2. Extension gathers repository metadata/tree signals
3. Scan signals are converted to score + findings
4. Verdict is generated (`GO` or `NO-GO`)
5. Dashboard surfaces latest scan summary and issue insights

## Current Limitations

- GitHub API calls are unauthenticated in prototype mode and can hit rate limits
- Some checks are heuristic and not a full static analysis engine
- VS Code and CLI integrations are visible in UI but currently marked pending
- Data persistence is local-storage based, not backed by a server database

## Suggested Next Prototype Milestones

- Add authenticated GitHub API support (token flow + increased rate limits)
- Add backend persistence for scan history and team workspaces
- Expand policy packs (OWASP, SOC2, internal release gates)
- Add true code-level scanning (SAST/secret scanning depth)
- Complete VS Code and CLI integration pipelines
