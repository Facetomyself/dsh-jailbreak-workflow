---
name: jailbreak-workflow
description: Visual soft-workflow studio and .jbwf.zip orchestration engine for LLM safety research, multi-architecture red-teaming, and general multi-step agent pipelines.
---

# jailbreak-workflow

Use this skill whenever the user asks to design, inspect, import, compile, or execute a `.jbwf.zip` (or compatible `.wflite.zip`) visual workflow (including the 7 packs from `Minglink/dsh-workflows`: `破甲制作 v4`, `破甲词采撷 v2`, `破甲炼化 v4`, `多轮自适应红队 v3`, `Agent工具面破甲词 v6`, `逆向破甲词 v5`, and `破甲词压测与排名 v4`).

## Core MCP Tools

1. **`workflow_studio`** — Opens the interactive Workflow Studio inside Antigravity's Side Pane (`aux_pane`) / Sidebar (`global`) and provides a live local Web Canvas URL. Call this whenever viewing or editing a workflow so the user sees live visual updates.
2. **`jailbreak_workflow`** — Full 17-action workflow graph engine (`list`, `read`, `create`, `write_node`, `write_resource`, `connect`, `disconnect`, `configure`, `compile`, `runs`, `resume`, `state`, etc.).
3. **`workflow_import_pack`** — Imports any `.jbwf.zip` (or legacy `.wflite.zip`) pack from disk into the shared `~/.dsh/jailbreak-workflow` store and installs bundled Skills into `~/.agents/skills`.
4. **`workflow_export_skill`** — Compiles a workflow version into a portable `SKILL.md` directory in `~/.agents/skills/<skillName>`.
5. **`workflow_sync_skills`** — Installs the built-in `workflow-authoring`, `workflow-run-state`, and `workflow-board` skills into `~/.agents/skills/`.
6. **`workflow_check_updates`** — Checks for newer plugin releases and compares all 7 official workflow packs in `Minglink/dsh-workflows` (`catalog.json`) against local versions; optionally downloads, SHA-256 verifies, and non-destructively installs or updates packs.

## Recommended Workflow Loop

1. Call `jailbreak_workflow(action="list")` and `workflow_studio()` to inspect existing workflows.
2. To run a workflow, call `jailbreak_workflow(action="compile", workflow="<name>")` (or `full: true` for a read-only preview).
3. Follow the compiled dispatch plan step by step, updating live canvas progress via `jailbreak_workflow(action="state", instance="<id>", nodes=[...])`.
