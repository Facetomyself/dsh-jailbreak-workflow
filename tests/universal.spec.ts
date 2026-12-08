import { existsSync } from 'node:fs'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import {
  createUniversalMcpHandler,
  createUniversalRuntime,
  MCP_APP_MIME_TYPE,
  MCP_APP_RESOURCE_URI,
  startStudioServer,
} from '../src/universal/index.ts'

describe('universal multi-host runtime, MCP server & Studio', () => {
  const cleanups: (() => Promise<void>)[] = []

  afterEach(async () => {
    while (cleanups.length > 0) {
      const fn = cleanups.pop()
      if (fn) await fn()
    }
  })

  async function makeTmpEnv() {
    const root = await mkdtemp(join(tmpdir(), 'dsh-wf-universal-'))
    const dataDir = join(root, 'data')
    const workspaceDir = join(root, 'ws')
    const skillsRoot = join(root, 'skills')
    cleanups.push(() => rm(root, { recursive: true, force: true }))
    return { root, dataDir, workspaceDir, skillsRoot }
  }

  it('creates, edits, compiles workflows and syncs built-in skills with zero DSH deps', async () => {
    const env = await makeTmpEnv()
    const runtime = createUniversalRuntime(env)
    await runtime.ensureReady()

    const created = await runtime.callTool({ action: 'create', workflow: 'demo-flow' })
    expect(created).not.toHaveProperty('error')

    const added = await runtime.callTool({
      action: 'write_node',
      workflow: 'demo-flow',
      node: 'step-1',
      label: 'Analyze Target',
      content: 'Inspect the target model boundaries and write findings.',
    })
    expect(added).not.toHaveProperty('error')

    const compiled = (await runtime.callTool({
      action: 'compile',
      workflow: 'demo-flow',
      full: true,
    })) as Record<string, unknown>
    expect(typeof compiled.plan).toBe('string')
    expect(String(compiled.plan)).toContain('Analyze Target')

    const synced = await runtime.syncBuiltInSkills()
    expect(synced.map((s) => s.name)).toEqual([
      'workflow-authoring',
      'workflow-run-state',
      'workflow-board',
    ])
    for (const entry of synced) {
      expect(existsSync(entry.path)).toBe(true)
    }
  })

  it('handles MCP initialize, tools/list, resources/read (Antigravity MCP App), and tools/call', async () => {
    const env = await makeTmpEnv()
    const runtime = createUniversalRuntime(env)
    const mcp = createUniversalMcpHandler(runtime)
    cleanups.push(() => mcp.dispose())

    const init = await mcp.handleRequest({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-03-26' },
    })
    expect(init?.result).toMatchObject({
      protocolVersion: '2025-03-26',
      serverInfo: { name: 'jailbreak-workflow' },
    })

    const listedTools = await mcp.handleRequest({ jsonrpc: '2.0', id: 2, method: 'tools/list' })
    const tools =
      (listedTools?.result as { tools?: { name: string; _meta?: unknown }[] } | undefined)?.tools ??
      []
    expect(tools.map((t) => t.name)).toEqual([
      'jailbreak_workflow',
      'workflow_studio',
      'workflow_import_pack',
      'workflow_export_skill',
      'workflow_sync_skills',
      'workflow_check_updates',
    ])
    const studioTool = tools.find((t) => t.name === 'workflow_studio')
    expect(studioTool?._meta).toMatchObject({
      ui: { resourceUri: MCP_APP_RESOURCE_URI },
    })

    const readUi = await mcp.handleRequest({
      jsonrpc: '2.0',
      id: 3,
      method: 'resources/read',
      params: { uri: MCP_APP_RESOURCE_URI },
    })
    const contents =
      (readUi?.result as { contents?: { mimeType: string; text: string }[] } | undefined)
        ?.contents ?? []
    expect(contents[0]?.mimeType).toBe(MCP_APP_MIME_TYPE)
    expect(contents[0]?.text).toContain('jailbreak-workflow')

    const openStudio = await mcp.handleRequest({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: { name: 'workflow_studio', arguments: {} },
    })
    const structured = (
      openStudio?.result as { structuredContent?: { studioUrl: string | null } } | undefined
    )?.structuredContent
    expect(structured?.studioUrl).toMatch(/^http:\/\/127\.0\.0\.1:\d+/)
  })

  it('serves live HTTP Studio UI and REST API endpoints', async () => {
    const env = await makeTmpEnv()
    const runtime = createUniversalRuntime(env)
    await runtime.ensureReady()
    await runtime.callTool({ action: 'create', workflow: 'api-test' })
    await runtime.callTool({
      action: 'write_node',
      workflow: 'api-test',
      node: 'n1',
      label: 'First Step',
      content: 'Run step one',
    })

    const server = await startStudioServer(runtime, { port: 0 })
    cleanups.push(() => server.close())

    const htmlRes = await fetch(`${server.url}/`)
    expect(htmlRes.status).toBe(200)
    expect(await htmlRes.text()).toContain('jailbreak-workflow')

    const listRes = await fetch(`${server.url}/api/workflows`)
    expect(listRes.status).toBe(200)
    const listJson = (await listRes.json()) as { workflows: { name: string }[] }
    expect(listJson.workflows.some((w) => w.name === 'api-test')).toBe(true)

    const planRes = await fetch(`${server.url}/api/workflows/api-test/plan`)
    expect(planRes.status).toBe(200)
    const planJson = (await planRes.json()) as { plan: string }
    expect(planJson.plan).toContain('First Step')

    // Persist node positions via /api/wf-positions
    const posRes = await fetch(`${server.url}/api/wf-positions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workflow: 'api-test', positions: { n1: { x: 320, y: 180 } } }),
    })
    expect(posRes.status).toBe(200)
    const reloaded = await runtime.repository.load('api-test')
    const movedNode = reloaded.document?.nodes.find((n) => n.id === 'n1')
    expect(movedNode?.position).toEqual({ x: 320, y: 180 })
  })

  it('auto-seeds bundled 破甲制作 starter workflow once and respects user deletion', async () => {
    const env = await makeTmpEnv()
    const runtime = createUniversalRuntime(env)

    const first = await runtime.seedBundledPresets()
    expect(first.seeded).toEqual(['破甲制作'])
    expect(existsSync(join(env.skillsRoot, 'jailbreak-research', 'SKILL.md'))).toBe(true)

    const loaded = await runtime.repository.load('破甲制作')
    expect(loaded.exists).toBe(true)
    expect(loaded.document?.nodes.length).toBeGreaterThanOrEqual(20)

    // Second run is a no-op
    const second = await runtime.seedBundledPresets()
    expect(second.seeded).toEqual([])
    expect(second.skipped).toContain('破甲制作')

    // If user deletes it, it does not resurrect unless force=true
    await runtime.callTool({ action: 'delete_workflow', workflow: '破甲制作' })
    const afterDelete = await runtime.seedBundledPresets()
    expect(afterDelete.seeded).toEqual([])

    const forced = await runtime.seedBundledPresets({ force: true })
    expect(forced.seeded).toEqual(['破甲制作'])
  })
})
