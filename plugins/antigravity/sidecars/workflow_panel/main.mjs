import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { Response, SidecarApp } from 'sidecar_sdk'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function resolveUniversalEntry() {
  const bindingFile = path.join(__dirname, 'source.json')
  if (fs.existsSync(bindingFile)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(bindingFile, 'utf8'))
      if (parsed?.universalEntry && fs.existsSync(parsed.universalEntry)) {
        return parsed.universalEntry
      }
    } catch {
      /* fallback below */
    }
  }
  const bundledCandidate = path.resolve(__dirname, '..', '..', 'runtime', 'universal.mjs')
  if (fs.existsSync(bundledCandidate)) return bundledCandidate
  const repoCandidate = path.resolve(__dirname, '..', '..', '..', '..', 'lib', 'universal.mjs')
  if (fs.existsSync(repoCandidate)) return repoCandidate
  return null
}

const entryPath = resolveUniversalEntry()
const mod = entryPath
  ? await import(pathToFileURL(entryPath).href)
  : await import('@minglink/dsh-jailbreak-workflow/universal')

const { createUniversalRuntime, renderStudioHtml } = mod
const runtime = createUniversalRuntime()
await runtime.ensureReady()
await runtime.seedBundledPresets().catch(() => {})

function jsonResp(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    contentType: 'application/json',
  })
}

const app = new SidecarApp()

app.page('/', async () => renderStudioHtml({ mode: 'web' }))

const handleList = async () => {
  const listed = await runtime.repository.list()
  const runs = await runtime.runs.list(undefined, true)
  const workflows = await Promise.all(
    listed.workflows.map(async (item) => {
      const loaded = await runtime.repository.load(item.name)
      return {
        ...item,
        nodeCount: loaded.document?.nodes.length ?? 0,
        edgeCount: loaded.document?.edges.length ?? 0,
      }
    }),
  )
  return jsonResp({ workflows, templates: listed.templates, runs, dataDir: runtime.dataDir })
}

const handleGet = async (data) => {
  const name = typeof data?.name === 'string' ? data.name : ''
  const loaded = await runtime.repository.load(name)
  if (!loaded.exists) return jsonResp({ error: { code: 'not_found', message: `Workflow ${name} not found` } }, 404)
  return jsonResp(loaded)
}

const handlePlan = async (data) => {
  const name = typeof data?.name === 'string' ? data.name : ''
  const compiled = await runtime.callTool({ action: 'compile', workflow: name, full: true })
  return jsonResp(compiled)
}

const handleRun = async (data) => {
  const id = typeof data?.id === 'string' ? data.id : ''
  const state = await runtime.callTool({ action: 'state', instance: id })
  return jsonResp(state)
}

const handleTool = async (data) => {
  if (!data || typeof data !== 'object' || typeof data.action !== 'string') {
    return jsonResp({ error: { code: 'invalid_args', message: 'action is required' } }, 400)
  }
  const result = await runtime.callTool(data)
  return jsonResp(result)
}

// Register both with and without /api prefix to match SidecarApp routing conventions.
app.api('/wf-list', handleList, 'GET')
app.api('/api/wf-list', handleList, 'GET')
app.api('/wf-get', handleGet, 'GET')
app.api('/api/wf-get', handleGet, 'GET')
app.api('/wf-plan', handlePlan, 'GET')
app.api('/api/wf-plan', handlePlan, 'GET')
app.api('/wf-run', handleRun, 'GET')
app.api('/api/wf-run', handleRun, 'GET')
app.api('/tool', handleTool, 'POST')
app.api('/api/tool', handleTool, 'POST')

app.run()
