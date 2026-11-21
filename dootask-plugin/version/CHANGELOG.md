### Maintained Again

- Deprecation withdrawn: external AI tools (Claude Desktop, Cursor, Claude Code, etc.) still need MCP access to DooTask, so this plugin is maintained again.

### Personal Access Tokens

- MCP clients now connect with a personal access token (starts with `dtp_`) created in DooTask Settings → Access tokens, instead of the expiring login token
- The "MCP Guide" now walks you through creating an access token; paste it into the page to fill in every client configuration (used only on the page, never saved)
- Opens in DooTask's new app window, with theme and language following DooTask
- Requires DooTask 1.11.0 or later

### Deprecated

- This plugin is deprecated. DooTask's built-in AI assistant and chatbot now run through the `doo` CLI and no longer depend on this MCP server; uninstalling from the App Store is recommended. The repository is kept for archival reference.

### Changed

- Now requires DooTask 1.7.91+ (require_version > 1.7.90).
- Removed the page-operation channel and OCR service; tool count reduced 33 → 29.
