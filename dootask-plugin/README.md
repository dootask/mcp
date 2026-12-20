# MCP Server Plugin

Expose your workspace as a **remote HTTP service** to Claude, Cursor, Codex, and other Model Context Protocol (MCP) clients. After installation, members create a personal access token in DooTask Settings → Access tokens and copy the generated configuration from the "MCP Guide" page — no local process required.

## What Can This Plugin Do?

- ✅ **15 read/write-separated unified tools** covering tasks, custom fields, projects/columns/tags/workflows, dialogs/groups, messages/todos, files, work reports, users, and global search
- 🧩 Optional **module picker** on the guide page (`?modules=task,project,...`) to keep LLM context lightweight
- 🌐 Centrally deployed on the plugin platform for remote multi-user access (`/apps/mcp_server/mcp` and `/apps/mcp_server/sse`), available 24/7 regardless of whether the desktop app is open
- 🔐 Authenticates with personal access tokens (`dtp_` prefix) with account-level permissions and sensitive-endpoint isolation; tokens can expire and be revoked anytime
- ⚡️ Built-in "MCP Guide" page with one-click copy configs for Claude Code, Cursor, VS Code, Claude Desktop, Codex, and more

## How to Use?

1. In DooTask, open Settings → Access tokens, click "New token" and copy the token (starts with `dtp_`)
2. Open "MCP Guide" in the application center, select your AI tool, paste the token, and copy the generated configuration

Requires DooTask 1.11.0 or later.

## FAQ

- **Does this service need extra external ports?** No. The container is managed by the platform and exposed via HTTPS at `/apps/mcp_server/mcp` and `/apps/mcp_server/sse`.
- **Will my token be shared with others?** No. Tokens are shown only once on creation and never saved or uploaded by the guide page. If a token leaks, delete it in Settings → Access tokens.
- **Can it be used from cloud or headless environments?** Yes, any MCP-compatible client that can reach your workspace URL with a personal access token can connect.
