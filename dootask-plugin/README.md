# MCP Remote Server (Cloud Edition)

Expose your workspace as a **remote HTTP service** to Claude and Model Context Protocol (MCP) clients. After installation, members create a personal access token in DooTask Settings → Access tokens, then follow the "MCP Guide" to put the token and server address into their AI tool — no local processes needed.

## What Can This Plugin Do?

- ✅ 25 tools consistent with the desktop MCP server (complete capabilities for users / projects / tasks / messages / files / work reports)
- 🌐 Centrally deployed on the plugin platform, accessible remotely by multiple members simultaneously
- 🔐 Authenticates with personal access tokens that carry your account's permissions; tokens can expire and be deleted at any time
- ⚡️ One-click copy of configuration for Claude Desktop, fastmcp CLI, and other common clients

## Differences from "Desktop MCP Server"

- Deployment location: Desktop version runs on personal computers, this plugin resides in platform containers and is accessible via HTTPS remotely.
- Use case: Desktop version is suitable for quick personal debugging, this plugin is ideal for team or cross-environment collaboration, accessible anytime, anywhere.
- Network requirements: Desktop version is limited to `http://localhost`, this plugin automatically generates public addresses at `/apps/mcp_server/...`.
- Token management: this plugin uses long-lived tokens created in Settings → Access tokens that don't expire with your login; delete a token to cut off the matching client.

If you only need to temporarily try MCP on your personal computer, the desktop version is sufficient; when you need to **share with a team or collaborate with Claude in the cloud/mobile**, choose this plugin.

## How to Use?

1. In DooTask, open Settings → Access tokens, click "New token" and copy the token (starts with `dtp_`)
2. Open "MCP Guide" in the application center, pick your AI tool, paste the token into the page and copy the generated configuration

Requires DooTask 1.11.0 or later.

## FAQ

- **Does this service need to expose external ports?** No. The plugin container is hosted by the platform and automatically provides `/apps/mcp_server/mcp` and `/apps/mcp_server/sse` via HTTPS.
- **Will the token be shared with others?** No. The token is shown only once when created, and pasting it into the guide page keeps it on that page only — never saved or uploaded. If it leaks, delete it in Settings → Access tokens.
- **Can it be used on mobile or browser?** As long as Claude/MCP-compatible clients can access the address provided by the plugin, they can connect to your workspace.
