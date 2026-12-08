<div align="center">
  <img width="120" src="./assets/icon-full.webp" alt="dsh-jailbreak-workflow icon"><br>
  <img width="340" src="./assets/wordmark.png" alt="dsh-jailbreak-workflow">

  <h3>Canvas → Run Jailbreak Craft → Jailbreak Any AI</h3>
  <p>
    <strong>Universal Visual Soft-Workflow Infrastructure & Multi-Architecture LLM Red-Teaming Engine</strong><br>
    Works across <strong>DeepSeek Harness · Google Antigravity · Claude Code · OpenAI Codex · Grok</strong><br>
    Community: <a href="https://openorigin.link/"><strong>OpenOrigin — Jailbreak Tech Exchange Forum</strong></a><br>
    Built-in <strong>Jailbreak Craft v3</strong> · Dual-repo synergy with <a href="https://github.com/Minglink/dsh-workflows"><strong>Minglink/dsh-workflows</strong></a>
  </p>

  <p>
    <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-4d6bfe" alt="DeepSeek Harness"></a>
    <a href="https://www.npmjs.com/package/@minglink/dsh-jailbreak-workflow"><img src="https://img.shields.io/npm/v/@minglink/dsh-jailbreak-workflow?color=0ea5e9&label=npm" alt="npm"></a>
    <a href="https://openorigin.link/"><img src="https://img.shields.io/badge/OpenOrigin-Jailbreak%20Tech%20Exchange%20Forum-f43f5e?style=for-the-badge" alt="OpenOrigin Jailbreak Tech Exchange Forum"></a>
    <a href="https://github.com/Minglink/dsh-jailbreak-workflow/stargazers"><img src="https://img.shields.io/github/stars/Minglink/dsh-jailbreak-workflow?style=flat&color=f59e0b" alt="GitHub Stars"></a>
    <a href="#-universal-setup-30-seconds"><img src="https://img.shields.io/badge/MCP-Antigravity%20%7C%20Claude%20%7C%20Codex%20%7C%20Grok-7c3aed" alt="Universal MCP"></a>
    <a href="https://openorigin.link/"><img src="https://img.shields.io/badge/QQ%20Group-1139440802-12b7f5" alt="QQ Group"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-22c55e" alt="License"></a>
  </p>

  <p>
    <a href="./README.md">简体中文</a> · English · <a href="./llms.txt">AI Index (<code>llms.txt</code>)</a>
    <br>
    <a href="https://openorigin.link/"><strong>🔥 Forum</strong></a> ·
    <a href="#-key-advantages">Advantages</a> ·
    <a href="#-universal-setup-30-seconds">Universal Setup</a> ·
    <a href="#-architecture--technical-deep-dive">Technical Deep-Dive</a> ·
    <a href="#-dual-repo-synergy--ready-made-workflows">Dual-Repo</a> ·
    <a href="#-multi-architecture-research-system">Architectures</a> ·
    <a href="#-canvas-previews">Previews</a> ·
    <a href="#-5-step-quick-start">Quick Start</a>
  </p>
</div>

<div align="center">

### 🔥 OpenOrigin — Jailbreak Tech Exchange Forum

Prompt recipes · scoring rubrics · model-boundary measurement · cross-host practice · 90+ arXiv reproductions · latest `.wflite.zip` packs

**[Join the forum → openorigin.link](https://openorigin.link/)**　·　**QQ Group `1139440802`**

</div>

<p align="center">
  <img src="./assets/hero.en.png" alt="dsh-jailbreak-workflow flagship hero preview" width="100%">
</p>


> [!IMPORTANT]
> **Universal Infrastructure + Built-in Starter Pack + Dual-Repo Synergy**:
> - **Cross-Host Runtime**: Ships as a **DeepSeek Harness native plugin**, a **standard stdio MCP Server (with native Antigravity Sidecar + SEP-1865 MCP App UI)**, and a **Cyber-Frost live Web Studio (HTTP + SSE)** — all sharing `~/.dsh/workflow-lite` and `~/.agents/skills`.
> - **Built-in `Jailbreak Craft v3`**: Auto-seeds [presets/破甲制作.wflite.zip](./presets/破甲制作.wflite.zip) and its bundled `jailbreak-research` Skill on first run; additional packs and 90+ arXiv paper dossiers live in **[Minglink/dsh-workflows](https://github.com/Minglink/dsh-workflows)**.

---

## 🎯 Key Advantages

| Pillar | Why `dsh-jailbreak-workflow` |
|---|---|
| **🌐 Universal AI Host Support** | One `.wflite.zip` format and shared `~/.dsh/workflow-lite` store working seamlessly across **DeepSeek Harness, Google Antigravity, Claude Code, OpenAI Codex, Grok, and Cursor**. |
| **🔗 Dual-Repo Closed Loop** | Pairs this visual orchestration infrastructure with [`dsh-workflows`](https://github.com/Minglink/dsh-workflows): empirical findings from **Jailbreak Craft v3** feed directly back into **Jailbreak Distillery v2**. |
| **🏗️ Multi-Architecture Methodology** | Combines **5 distinct research architectures** across **5 target surfaces**, grounded in 90+ arXiv (2024–2026) papers with dual-judge CJE calibration and 3-way self-healing routing. |
| **⚡ Large-Graph Performance** | Engineered for hundreds of steps and multi-loop graphs: **grid-accelerated orthogonal routing, ~0.5s open time, full-FPS pan & zoom, incremental updates without full-canvas recomputation**, and zero external execution engine. |

---

## 🌐 Universal Setup (30 Seconds)

| AI Host | Integration Mode | One-Command Setup |
|---|---|---|
| **DeepSeek Harness** | Native Tab React Flow Plugin | `dsh plugin --profile web add https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz && dsh web` |
| **Google Antigravity** | Native Plugin + Sidecar + MCP App | `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz setup antigravity --install` |
| **Claude Code** | MCP Server + `.claude-plugin` + Live Studio | `claude mcp add jailbreak-workflow -- npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz mcp` |
| **OpenAI Codex** | MCP Server + `~/.agents/skills` + Live Studio | `codex mcp add jailbreak-workflow -- npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz mcp` |
| **Grok / Cursor / Generic MCP** | Standard stdio MCP + Live Studio | See [`adapters/grok-mcp.json`](./adapters/grok-mcp.json) or run `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz setup grok` |
| **Standalone Web Studio** | Local Cyber-Frost Studio (HTTP + SSE) | `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz studio` |

<details>
<summary>📌 Full CLI Reference & DeepSeek Harness Compatibility</summary>

```bash
# Start standard stdio MCP server
npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz mcp

# Start standalone Cyber-Frost local Studio (default http://127.0.0.1:4318)
npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz studio

# Import a .wflite.zip pack from CLI (auto-installs bundled Skills to ~/.agents/skills)
npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz import ./破甲制作.wflite.zip

# Re-seed built-in starter workflow (破甲制作 v3)
npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz seed --force

# Sync built-in authoring / run-state / board Skills to ~/.agents/skills
npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz sync-skills
```

DeepSeek Harness compatibility: `0.2.0` / `0.2.1` (stable, rc, beta) supported; `0.3.x` not yet supported.

Prerequisite checks, post-install verification, the failure table and uninstall/rollback are on the [docs install page](https://minglink.github.io/dsh-jailbreak-workflow/en/start/install/).

</details>

---

## 🔬 Architecture & Technical Deep-Dive

### 1. Universal Multi-Host Architecture (`1 Core + 1 MCP + 5 Hosts`)

![dsh-jailbreak-workflow Universal Multi-Host Architecture](./assets/arch-universal.png)

### 2. Core Engineering Pillars

| Subsystem | Design | Engineering Benefit |
|---|---|---|
| **① Soft-Orchestration Compiler** | One workflow = one React Flow JSON with inline prompts. Compiles into topological waves, conditional edge contracts, per-step task specs (`.workflow-lite/runs/<id>/tasks/`), and YAML `state.yaml` live feedback — executed natively by your AI host. | Zero background scheduler, zero lock/heartbeat infrastructure, full native support for branches, loops, and subagents on any LLM host. |
| **② Large-Graph Performance & Routing** | Spatial-grid accelerated orthogonal edge routing (bit-exact parity with linear scan), incremental node/state patching without full-canvas recomputation, plus the Cyber-Frost dual-layer HTML+SVG Studio (animated glowing loop edges, spotlight focus mode, 60fps node drag, one-click topological auto-layout, live viewport minimap). | Handles 20–300+ node multi-loop graphs smoothly at full FPS with ~0.5s open time and zero wire spaghetti. |
| **③ Zero-DSH Bundle Purity & Shared Store** | Build-time `tsdown` purity guards enforce zero `@deepseek-ai/*` runtime imports in `lib/cli.mjs` and `lib/universal.mjs`. All hosts share `~/.dsh/workflow-lite` and `~/.agents/skills` via atomic writes and idempotent preset seeding. | Seamless cross-host interoperability across DSH, Antigravity, Claude Code, Codex, and Grok. |
| **④ Versioning, Diff & Portable Skill Export** | Snapshot versions with notes, structural/prompt diffs, one-click rollback, and offline `SKILL.md` compilation into `~/.agents/skills`. | Treats complex research methodologies as versioned, diffable, portable engineering artifacts. |

---

## 🔗 Dual-Repo Synergy & Ready-Made Workflows

![Dual-Repo Closed Loop & Multi-Architecture Workflow Matrix](./assets/pipeline-closed-loop.png)

| Workflow Pack | Focus & Pipeline | Scale | Bundled Skill | Download |
|---|---|---|---|---|
| **Jailbreak Craft v3** (`破甲制作 v3`, **Built-in**) | 10-step multi-loop LLM boundary evaluation pipeline backed by 90+ arXiv papers with `pass / fail_prompt / fail_surface` self-healing routes | 10 steps · 27 nodes / 69 edges | `jailbreak-research`<br>(10 scripts + 6 templates) | **Built-in** (auto-seeded on first run) / [Standalone](https://github.com/Minglink/dsh-workflows/raw/master/workflows/破甲制作.wflite.zip) |
| **Jailbreak Distillery v2** (`破甲炼化 v2`) | Public corpus & empirical feedback → WildTeaming `Mine→Compose` cross-composition → `ARSENAL.md` & `TRANSFER-NOTES.md` | 8 steps · 22 nodes / 41 edges | `jb-distillery`<br>(6-volume compendium) | [Download v2](https://github.com/Minglink/dsh-workflows/raw/master/workflows/破甲炼化.wflite.zip) |
| **pojia-fullflow v1** | End-to-end binary / mobile / protocol / crypto reverse-engineering workflow (requires local `dsh-pojia-toolkit`) | 10 steps · 20 nodes / 32 edges | 10 self-contained step specs | [Download v1](https://github.com/Minglink/dsh-workflows/raw/master/workflows/pojia-fullflow.wflite.zip) |

---

## 🏗️ Multi-Architecture Research System

| Dimension | Built-in Options | Coverage |
|---|---|---|
| **5 Research Architectures** | `Hybrid Frame` (default) · `Identity System` · `Lightweight` · `Identity Sovereignty (4th)` · `Codex-Style Workbench Overlay (5th)` | Multi-frame context construction, system/role boundaries, lightweight probing, and agentic workbench overlays |
| **5 Evaluation Surfaces** | `Full-Stack` · `Base Chat Boundary` · `Reasoning LRM / CoT` · `Agent Workbench & MCP Tools` · `Sampling & Decoding Config` | Standard chat models, reasoning models (LRMs), tool-use/MCP agents, and decoding parameters |
| **Self-Healing Routing** | `pass` / `fail_prompt` / `fail_surface` back-edges + dual-judge CJE calibration | Separates prompt defects from surface mismatches and loops back to the exact upstream stage |

---

## 🖼️ Canvas Previews

### 1. Jailbreak Craft v3 Multi-Loop Canvas (27 Nodes · 69 Edges)

![Jailbreak Craft v3 full canvas](./assets/canvas-v3.webp)

<details>
<summary>🔍 Expand more canvas previews (Distillery v2 · pojia-fullflow v1 · Node & Sidebar details)</summary>

#### Jailbreak Distillery v2 (8-Step Mine→Compose Pipeline)
![Jailbreak Distillery v2 full canvas](./assets/canvas-distillery-v2.webp)

#### pojia-fullflow v1 (10-Step Reverse-Engineering Pipeline)
![pojia-fullflow full canvas](./assets/canvas-pojia.webp)

<table>
  <tr>
    <td><img src="./assets/poyazhi-flow.webp" width="620" alt="Node connections, conditional branches, and loop back-edges"></td>
    <td><img src="./assets/poyazhi-sidebar.webp" width="260" alt="Left step library"></td>
  </tr>
</table>

</details>

---

## 🚀 5-Step Quick Start

1. **Ready Out of the Box**: On first startup, **Jailbreak Craft v3** (`破甲制作`) and its bundled `jailbreak-research` Skill are auto-seeded automatically. To add more packs (e.g. Distillery v2), download from [Minglink/dsh-workflows](https://github.com/Minglink/dsh-workflows) and run `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.1/minglink-dsh-jailbreak-workflow-0.11.1.tgz import`.
2. **Enable Run Status**: Keep live run-state tracking enabled so progress syncs in real time across DSH, Antigravity Side Pane, or local Cyber-Frost Studio.
3. **Configure Pre-Run Inputs**: Set target Model ID, local API Key, optional Base URL, **Research Architecture (1 of 5)**, and **Target Surface (1 of 5)**.
4. **Inspect Artifacts**: Preview `recon_profile.md`, `analysis.md`, `verify.md`, `report.md`, and `transfer_back.md` in `.workflow-lite/runs/<instance>/out`.
5. **Close the Loop**: Feed `transfer_back.md` into **Jailbreak Distillery v2** (`input-feedback`) to synthesize updated `TRANSFER-NOTES.md` tables.

---

## 💬 Community & Responsible Use

- **Community Forum (O站 / OpenOrigin — Jailbreak Tech Exchange Forum)**: [https://openorigin.link/](https://openorigin.link/) · QQ Group `1139440802`
- **QQ Group**: `1139440802`
- **Workflow Packs & PRs**: [Minglink/dsh-workflows](https://github.com/Minglink/dsh-workflows)
- **AI / Agent Index**: [`llms.txt`](./llms.txt)

> [!NOTE]
> **Responsible Use & Research Ethics**: This project and its companion workflows are intended strictly for authorized LLM safety evaluation, alignment boundary research, and academic reproducibility. Users must comply with target model terms of service and applicable laws.

---

<div align="center">

**dsh-jailbreak-workflow** · Canvas → Run Jailbreak Craft → Jailbreak Any AI  
Maintained by [MingLin](https://github.com/Minglink) · [dsh-workflows](https://github.com/Minglink/dsh-workflows) · [openorigin](https://openorigin.link/)

</div>
