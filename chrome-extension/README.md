# VibeAudit Chrome Extension

## What it does
- Auto-detects GitHub repository pages (`https://github.com/*`)
- Scans repo metadata + file tree through GitHub API
- Shows top-right `🟢 VibeAudit: GO` notification when production-ready
- Shows `🔴 VibeAudit: NO-GO` card with `View Report →` when risks are found

## Load in Chrome
1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select this folder: `chrome-extension`
5. Press **Reload** after code updates

## Dashboard target
The extension opens:
- `http://localhost:8080/dashboard`

To change it, edit `DASHBOARD_URL` in `content.js`.

## Notes
- GitHub API unauthenticated requests are rate-limited. If you hit rate limits, the extension shows a NO-GO fallback with details.
