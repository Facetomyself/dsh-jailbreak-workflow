# Workflow Studio — Antigravity Plugin

Native Google Antigravity plugin bundle for `@minglink/dsh-jailbreak-workflow`.

## Features

- **Native Side Pane & Sidebar Canvas**: `workflow_studio` renders as an Antigravity MCP App (`ui://dsh-workflow/studio.html`).
- **Shared Storage with DeepSeek Harness**: Reads/writes `~/.dsh/jailbreak-workflow` and `~/.agents/skills` so workflows imported in DSH, Codex, Claude Code, or Antigravity stay 100% in sync.
- **Full 17-Action Graph Engine**: Complete `jailbreak_workflow` tool parity + `.jbwf.zip` (and legacy `.wflite.zip`) import and standalone `SKILL.md` export.

## Install

```bash
npx -y @minglink/dsh-jailbreak-workflow setup antigravity --install
```
