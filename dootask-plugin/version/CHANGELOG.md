### Added

- Rebuilt the MCP backend on top of `doo mcp` (official Go MCP SDK), sharing a single capability layer with DooTask CLI.
- Consolidated into **17 read/write-separated tools** (10 read-only + 7 write, 9 optional modules), adding 35+ new capabilities including kanban columns, project tags, workflow transitions, task archive/uncomplete, group management, dialog inbox/unread stats, full message todo workflows, document outline/paged reading, and report sharing/unread counts.
- Added the "Installed Apps" module (`app`), allowing AI to safely discover and invoke installed DooTask apps (such as Approve, OKR, Meeting Room, Asset Hub, and KPI) via `query_app` (read-only) and `manage_app` (write).
- Added on-demand module filtering via `?modules=...` with an interactive module picker (including the "Installed Apps" toggle) and refreshed examples in the "MCP Guide" page to keep LLM context lightweight.

### Improved

- Switched container image to minimal Alpine + static Go binary (`doo v3.6.0`, ~35 MB vs ~175 MB previously), with faster startup and stateless per-request multi-user isolation.
- Added UTF-8-safe output truncation for large app responses to prevent context overflow or broken multibyte characters.

### Fixed

- Fixed an issue where updating a project tag via MCP failed with a parameter error due to missing `project_id`, and preserved unspecified name/color values automatically.
- Fixed an issue where updating a task custom field via MCP failed because the existing field type and configuration were not preserved on save.
- Fixed parameter mapping and recipient handling when setting message todo reminders via MCP, defaulting to the current user when no recipients are specified.
