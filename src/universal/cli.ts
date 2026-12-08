/**
 * Unified CLI for `@minglink/dsh-jailbreak-workflow` (`dsh-workflow`).
 *
 * Commands:
 * - `dsh-workflow mcp`              Start stdio MCP Server (Antigravity / Claude Code / Codex / Grok)
 * - `dsh-workflow studio`           Start standalone local Visual Workflow Studio (HTTP + SSE)
 * - `dsh-workflow import <zip>`     Import a `.jbwf.zip` workflow pack + bundled Skills
 * - `dsh-workflow sync-skills`      Install built-in authoring/run-state/board Skills to `~/.agents/skills`
 * - `dsh-workflow setup [host]`     Print ready-to-use setup instructions for Antigravity / Claude / Codex / Grok / DSH
 *
 * @module @minglink/dsh-jailbreak-workflow/universal/cli
 */

import { existsSync } from 'node:fs'
import { cp, mkdir, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pluginVersion } from '../host/version.ts'
import { runStdioMcpServer } from './mcpServer.ts'
import { createUniversalRuntime } from './runtime.ts'
import { startStudioServer } from './studioServer.ts'

const RELEASE_TGZ_URL =
  'https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.1.0/minglink-dsh-jailbreak-workflow-1.1.0.tgz'
const RELEASE_ZIP_URL =
  'https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/v1.1.0/dsh-jailbreak-workflow-local.zip'

function parseArgs(argv: string[]): {
  command: string
  positionals: string[]
  flags: Record<string, string | boolean>
} {
  const command = argv[0] ?? 'help'
  const positionals: string[] = []
  const flags: Record<string, string | boolean> = {}
  for (let i = 1; i < argv.length; i++) {
    const token = argv[i]
    if (token === undefined) continue
    if (token.startsWith('--')) {
      const eq = token.indexOf('=')
      if (eq !== -1) {
        flags[token.slice(2, eq)] = token.slice(eq + 1)
      } else {
        const key = token.slice(2)
        const next = argv[i + 1]
        if (next !== undefined && !next.startsWith('--')) {
          flags[key] = next
          i++
        } else {
          flags[key] = true
        }
      }
    } else {
      positionals.push(token)
    }
  }
  return { command, positionals, flags }
}

function stringFlag(flags: Record<string, string | boolean>, key: string): string | undefined {
  const val = flags[key]
  return typeof val === 'string' && val.trim() !== '' ? val.trim() : undefined
}

function numberFlag(flags: Record<string, string | boolean>, key: string): number | undefined {
  const raw = stringFlag(flags, key)
  if (raw === undefined) return undefined
  const num = Number(raw)
  return Number.isInteger(num) && num >= 0 ? num : undefined
}

function printHelp(): void {
  console.log(`dsh-workflow — Universal Visual Soft-Workflow Infrastructure

Usage:
  dsh-workflow mcp [--data-dir <dir>] [--workspace <dir>] [--studio-port <port>]
      Start the standard stdio MCP Server (for Antigravity, Claude Code, Codex, Grok, Cursor).

  dsh-workflow studio [--port <port>] [--host <host>] [--data-dir <dir>]
      Start the standalone local Visual Workflow Studio (HTTP + SSE live canvas).

  dsh-workflow import <file.jbwf.zip> [--name <name>] [--merge] [--overwrite-skills]
      Import a .jbwf.zip (or legacy .wflite.zip) workflow pack and install bundled Skills into ~/.agents/skills.

  dsh-workflow seed [--force]
      Seed built-in starter workflow(s) (破甲制作 v4) into the shared workflow store.

  dsh-workflow check-updates [--force] [--json]
      Check for new plugin releases and official workflow pack updates (dsh-workflows catalog.json).

  dsh-workflow update [<name> | --all] [--overwrite-skills]
      Download, SHA-256 verify, and non-destructively install or update official workflow pack(s).

  dsh-workflow sync-skills [--skills-dir <dir>]
      Install built-in workflow-authoring, workflow-run-state, and workflow-board Skills.

  dsh-workflow setup <antigravity|claude|codex|grok|dsh|all> [--install] [--dest <dir>]
      Show (or install with --install for antigravity) host integration configuration.
`)
}

async function handleSetup(
  target: string,
  installFlag: boolean,
  destOverride?: string,
): Promise<void> {
  const t = target.toLowerCase()
  const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')

  if (t === 'antigravity' || t === 'agy' || t === 'all') {
    const srcPlugin = join(pkgRoot, 'plugins', 'antigravity')
    const destPlugin = destOverride
      ? resolve(destOverride)
      : join(homedir(), '.gemini', 'config', 'plugins', 'jailbreak-workflow')
    if (installFlag) {
      await mkdir(dirname(destPlugin), { recursive: true })
      await cp(srcPlugin, destPlugin, { recursive: true, force: true })

      // Copy standalone runtime bundles + presets into destPlugin/runtime so both
      // Antigravity Sidecar and MCP server run permanently offline with zero node_modules.
      const runtimeDir = join(destPlugin, 'runtime')
      await mkdir(runtimeDir, { recursive: true })
      const srcUniversal = join(pkgRoot, 'lib', 'universal.mjs')
      const srcCli = join(pkgRoot, 'lib', 'cli.mjs')
      const srcPresets = join(pkgRoot, 'presets')
      const destUniversal = join(runtimeDir, 'universal.mjs')
      const destCli = join(runtimeDir, 'cli.mjs')
      if (existsSync(srcUniversal)) {
        await cp(srcUniversal, destUniversal, { force: true })
      }
      if (existsSync(srcCli)) {
        await cp(srcCli, destCli, { force: true })
      }
      if (existsSync(srcPresets)) {
        await cp(srcPresets, join(runtimeDir, 'presets'), { recursive: true, force: true })
      }
      await writeFile(
        join(runtimeDir, 'package.json'),
        `${JSON.stringify(
          {
            name: '@minglink/dsh-jailbreak-workflow',
            version: pluginVersion() || '1.1.0',
            type: 'module',
          },
          null,
          2,
        )}\n`,
        'utf8',
      )

      if (existsSync(destUniversal)) {
        await writeFile(
          join(destPlugin, 'sidecars', 'workflow_panel', 'source.json'),
          `${JSON.stringify({ universalEntry: destUniversal }, null, 2)}\n`,
          'utf8',
        )
      }
      if (existsSync(destCli)) {
        await writeFile(
          join(destPlugin, 'mcp_config.json'),
          `${JSON.stringify(
            {
              mcpServers: {
                'jailbreak-workflow': {
                  command: 'node',
                  args: [destCli, 'mcp'],
                },
              },
            },
            null,
            2,
          )}\n`,
          'utf8',
        )
      }

      console.log(`✅ Installed Antigravity plugin (with standalone runtime) to: ${destPlugin}`)
    } else {
      console.log(`=== Google Antigravity (反重力) ===
Option A — One-command local install (bundles standalone runtime + Sidecar + MCP):
  npx -y ${RELEASE_TGZ_URL} setup antigravity --install

Option B — Copy plugin directory manually:
  Source: ${srcPlugin}
  Target: ${destPlugin}
`)
    }
  }

  if (t === 'claude' || t === 'claude-code' || t === 'all') {
    console.log(`=== Claude Code ===
One-command MCP registration:
  claude mcp add jailbreak-workflow -- npx -y ${RELEASE_TGZ_URL} mcp

Or load as a Claude Code plugin directory:
  claude --plugin-dir ${pkgRoot}
`)
  }

  if (t === 'codex' || t === 'openai-codex' || t === 'all') {
    console.log(`=== OpenAI Codex ===
One-command MCP registration:
  codex mcp add jailbreak-workflow -- npx -y ${RELEASE_TGZ_URL} mcp

Or add to ~/.codex/config.toml:
  [mcp_servers.jailbreak-workflow]
  command = "npx"
  args = ["-y", "${RELEASE_TGZ_URL}", "mcp"]
`)
  }

  if (t === 'grok' || t === 'mcp' || t === 'all') {
    console.log(`=== Grok CLI / Cursor / Windsurf / Generic MCP ===
Add to your MCP client config JSON:
{
  "mcpServers": {
    "jailbreak-workflow": {
      "command": "npx",
      "args": ["-y", "${RELEASE_TGZ_URL}", "mcp"]
    }
  }
}
`)
  }

  if (t === 'dsh' || t === 'deepseek' || t === 'all') {
    console.log(`=== DeepSeek Harness ===
Web profile (GitHub Release tarball):
  dsh plugin --profile web add ${RELEASE_TGZ_URL}
  dsh web

Desktop (local directory — DO NOT use GitHub "Download ZIP" source archive):
  1. Download ${RELEASE_ZIP_URL}
  2. Unzip to get the "package" folder (contains prebuilt lib/ and package.json)
  3. Plugins -> Add Plugin -> Install Third-Party Plugin -> select that "package" folder -> Restart
`)
  }
}

async function main(): Promise<void> {
  const { command, positionals, flags } = parseArgs(process.argv.slice(2))
  if (command === 'help' || command === '--help' || command === '-h') {
    printHelp()
    return
  }

  const dataDir = stringFlag(flags, 'data-dir')
  const workspaceDir = stringFlag(flags, 'workspace')
  const skillsRoot = stringFlag(flags, 'skills-dir')

  const runtime = createUniversalRuntime({
    ...(dataDir ? { dataDir } : {}),
    ...(workspaceDir ? { workspaceDir } : {}),
    ...(skillsRoot ? { skillsRoot } : {}),
  })

  switch (command) {
    case 'mcp': {
      await runtime.seedBundledPresets().catch(() => {})
      const studioPort = numberFlag(flags, 'studio-port')
      await runStdioMcpServer(runtime, {
        ...(studioPort !== undefined ? { studioPort } : {}),
        ...(flags['no-http'] === true ? { disableLocalHttp: true } : {}),
      })
      return
    }

    case 'studio': {
      await runtime.seedBundledPresets().catch(() => {})
      const port = numberFlag(flags, 'port') ?? 4318
      const host = stringFlag(flags, 'host') ?? '127.0.0.1'
      const server = await startStudioServer(runtime, { port, host })
      console.log(`⚡ Workflow Studio running at: ${server.url}`)
      console.log(`📁 Shared dataDir: ${runtime.dataDir}`)
      console.log(`🧩 Shared skillsRoot: ${runtime.skillsRoot}`)
      console.log('Press Ctrl+C to stop.')
      // 仅在非 MCP 场景静默向 stderr 输出一条缓存更新提醒，绝不阻塞启动。
      void runtime
        .checkUpdates({ force: false })
        .then((u) => {
          if (u.plugin?.updateAvailable === true) {
            console.error(
              `[update] New plugin release v${u.plugin.latestVersion} available (current v${u.currentVersion}): ${u.plugin.releaseUrl}`,
            )
          } else if (u.updatablePackCount > 0) {
            console.error(
              `[update] ${u.updatablePackCount} official workflow pack(s) can be updated. Run: dsh-workflow update --all`,
            )
          }
        })
        .catch(() => {})
      process.once('SIGINT', () => void server.close().finally(() => process.exit(0)))
      process.once('SIGTERM', () => void server.close().finally(() => process.exit(0)))
      return
    }

    case 'check-updates': {
      const status = await runtime.checkUpdates({ force: flags.force === true })
      if (flags.json === true) {
        console.log(JSON.stringify(status, null, 2))
        return
      }
      const p = status.plugin
      console.log(
        `Plugin: v${status.currentVersion}${p?.updateAvailable === true ? ` -> v${p.latestVersion} AVAILABLE (${p.releaseUrl})` : ' (up to date)'}`,
      )
      if (status.status === 'disabled') {
        console.log('Auto-update check is disabled via environment variable.')
      }
      if (status.packs.length > 0) {
        console.log(`\nOfficial workflow packs (${status.packs.length}):`)
        for (const pack of status.packs) {
          const tag =
            pack.status === 'up_to_date'
              ? 'OK'
              : pack.status === 'update_available'
                ? 'UPDATE'
                : 'NEW'
          const localStr = pack.localVersion === null ? 'not installed' : `v${pack.localVersion}`
          console.log(`  [${tag.padEnd(6)}] ${pack.name} (${localStr} -> v${pack.version})`)
        }
      }
      if (status.error !== undefined) {
        console.error(`\nWarning: ${status.error}`)
      }
      return
    }

    case 'update': {
      const overwriteSkills = flags['overwrite-skills'] === true
      const target = positionals[0]
      if (flags.all === true) {
        const status = await runtime.checkUpdates({ force: flags.force === true })
        const updatable = status.packs.filter((p) => p.status === 'update_available')
        if (updatable.length === 0) {
          console.log('✅ All installed official workflow packs are already up to date.')
          return
        }
        let failures = 0
        for (const pack of updatable) {
          const res = await runtime.installOfficialPack({ name: pack.name, overwriteSkills })
          if (!res.ok) {
            console.error(
              `❌ Failed to update "${pack.name}": [${res.error.code}] ${res.error.message}`,
            )
            failures++
          } else {
            console.log(
              `✅ Updated "${res.result.name}" -> v${res.result.version} (SHA-256 ${res.result.sha256.slice(0, 12)}…)`,
            )
          }
        }
        if (failures > 0) process.exit(1)
        return
      }
      if (!target) {
        console.error('Usage: dsh-workflow update <workflow-name> | --all [--overwrite-skills]')
        process.exit(1)
      }
      const res = await runtime.installOfficialPack({ name: target, overwriteSkills })
      if (!res.ok) {
        console.error(`[${res.error.code}] ${res.error.message}`)
        process.exit(1)
      }
      console.log(
        `✅ ${res.result.mode === 'merge' ? 'Updated' : 'Installed'} "${res.result.name}" v${res.result.version} (SHA-256 ${res.result.sha256.slice(0, 12)}…)`,
      )
      return
    }

    case 'import': {
      const zipPath = positionals[0]
      if (!zipPath) {
        console.error('Error: missing <file.jbwf.zip> argument')
        process.exit(1)
      }
      await runtime.ensureReady()
      const name = stringFlag(flags, 'name')
      const res = await runtime.importPackFile(zipPath, {
        ...(name ? { name } : {}),
        mode: flags.merge === true ? 'merge' : 'new',
        skillConflict: flags['overwrite-skills'] === true ? 'overwrite' : 'skip',
      })
      if (!res.ok) {
        console.error(`[${res.error.code}] ${res.error.message}`)
        process.exit(1)
      }
      console.log(
        `✅ Imported "${res.result.name}" (${res.result.versions} version(s), ${res.result.skills.length} skill(s))`,
      )
      return
    }

    case 'seed': {
      const res = await runtime.seedBundledPresets({ force: flags.force === true })
      if (res.seeded.length > 0) {
        console.log(`✅ Seeded starter workflow(s): ${res.seeded.join(', ')}`)
      } else {
        console.log(`ℹ️ Starter workflow(s) already present or seeded (${res.skipped.join(', ')})`)
      }
      return
    }

    case 'sync-skills': {
      const installed = await runtime.syncBuiltInSkills()
      console.log(`✅ Synced ${installed.length} built-in skills to ${runtime.skillsRoot}:`)
      for (const s of installed) {
        console.log(`  - ${s.name}: ${s.path}`)
      }
      return
    }

    case 'setup': {
      await handleSetup(positionals[0] ?? 'all', flags.install === true, stringFlag(flags, 'dest'))
      return
    }

    default:
      console.error(`Unknown command: ${command}`)
      printHelp()
      process.exit(1)
  }
}

void main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err))
  process.exit(1)
})
