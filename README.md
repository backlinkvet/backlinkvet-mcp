# BacklinkVet MCP Server

Free, public **Model Context Protocol (MCP)** server giving AI coding agents (**Claude Code, Cursor, OpenAI Codex CLI, Gemini CLI, Antigravity**) direct read access to **BacklinkVet's checked database of 1,780+ SaaS, AI, MCP, and startup directories**.

Check real Domain Rating (DR), estimated monthly traffic, submission cost model (`free`, `freemium`, `paid`, `badge_required`), and verified link attributes (`dofollow`, `nofollow`, `dofollow_top3_only`) before wasting hours submitting to dead forms or hidden paywalls.

- **Remote Streamable HTTP Endpoint**: `https://backlinkvet.com/mcp` (zero auth required for free directory queries)
- **Free Web Directory Database**: https://backlinkvet.com/directories/
- **Full AI Kit (19 SEO & AI Visibility Skills + Chrome Form-Filling + Weekly Link Checks)**: https://backlinkvet.com/#pricing

---

## Available Tools

| Tool | Description |
|---|---|
| `search_directories` | Search and filter 1,780+ checked directories by keyword/niche, link type (`dofollow`, `nofollow`), cost (`free`, `free_freemium`, `paid`), minimum DR, and hide badge/reciprocal traps. |
| `check_directory` | Inspect any directory domain (e.g. `saashub.com`, `producthunt.com`, `glama.ai`, `uneed.best`) for DR, estimated traffic, real cost model, link type, and direct submit URL. |
| `get_catalog_stats` | Retrieve live catalog totals (total checked sites, dofollow count, free/freemium count, top categories, and last update date). |

---

## Quick Start

### Option 1 — Remote Streamable HTTP (Recommended, Zero Install)

Add to your MCP config (`claude_desktop_config.json`, `.mcp.json`, Cursor MCP settings, or `~/.gemini/config/mcp_config.json`):

```json
{
  "mcpServers": {
    "backlinkvet": {
      "url": "https://backlinkvet.com/mcp"
    }
  }
}
```

### Option 2 — Local Stdio Bridge (Node.js 18+, Zero Dependencies)

```bash
git clone https://github.com/backlinkvet/backlinkvet-mcp.git
cd backlinkvet-mcp
node index.js
```

Or configure your MCP client to run `node /path/to/backlinkvet-mcp/index.js`.

---

## Free vs BacklinkVet Kit

- **Free (this MCP server + [backlinkvet.com/directories](https://backlinkvet.com/directories/))**: Search, filter, and check 1,780+ vetted directories for manual submissions.
- **BacklinkVet Kit (one-time payment)**: Unlocks the full 2,780+ catalog (including editorial blogs & publishers), **19 local SEO & AI Visibility (GEO) skills** (71-point launch audit, ChatGPT/Perplexity citation checks, `llms.txt`, `JSON-LD`, asset generator, competitor backlink gaps, editorial outreach), unique copy drafting & assisted Chrome form-filling, and weekly live link monitoring.

## License

MIT — see [LICENSE](./LICENSE).
