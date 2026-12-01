import { join, resolve } from 'node:path'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import assert from 'node:assert/strict'

const executable = process.argv[2]
if (!executable) throw new Error('Pass the compiled research worker path.')
const token = 'signal-desk-local-fixture'
let calls = 0
const outputDir = await mkdtemp(join(tmpdir(), 'signal-desk-smoke-'))
const resultFile = join(outputDir, 'brief.json')
const server = Bun.serve({
  hostname: '127.0.0.1',
  port: 0,
  async fetch(req) {
    if (new URL(req.url).pathname !== '/v1/chat/completions')
      return new Response('not found', { status: 404 })
    assert.equal(req.headers.get('authorization'), `Bearer ${token}`)
    const body = (await req.json()) as {
      model: string
      messages: unknown[]
      stream?: boolean
      tool_choice?: string
      tools?: { function?: { name?: string } }[]
    }
    assert.equal(body.model, 'signal-test')
    const messages = JSON.stringify(body.messages)
    const evidenceTool = body.tools?.find((tool) => tool.function?.name === 'signal_desk_evidence')
    const isTitle = !messages.includes('signal_desk_evidence') && !messages.includes('Evaluation evidence')
    const toolCall = !isTitle && !messages.includes('Evaluation evidence')
    if (toolCall)
      assert(evidenceTool, `Expected the selected-evidence tool, saw ${JSON.stringify(body.tools)}`)
    assert((body.tools ?? []).every((tool) => tool.function?.name === 'signal_desk_evidence'))
    if (evidenceTool) assert.notEqual(body.tool_choice, 'none')
    calls++
    const content = 'Evidence review: verify commercial developments at the primary source [s1] [s2].'
    const core = { id: 'fixture', created: 100, model: 'signal-test' }
    const call = {
      id: 'call_evidence',
      type: 'function',
      function: { name: 'signal_desk_evidence', arguments: '{}' },
    }
    if (!body.stream)
      return Response.json({
        ...core,
        object: 'chat.completion',
        choices: [
          {
            index: 0,
            message: toolCall
              ? { role: 'assistant', content: null, tool_calls: [call] }
              : { role: 'assistant', content },
            finish_reason: toolCall ? 'tool_calls' : 'stop',
          },
        ],
        usage: { prompt_tokens: 20, completion_tokens: 14, total_tokens: 34 },
      })
    const chunk = (delta: object, finish_reason: string | null) =>
      `data: ${JSON.stringify({ ...core, object: 'chat.completion.chunk', choices: [{ index: 0, delta, finish_reason }] })}\n\n`
    return new Response(
      `${chunk(toolCall ? { role: 'assistant', tool_calls: [{ index: 0, ...call }] } : { role: 'assistant', content }, null)}${chunk({}, toolCall ? 'tool_calls' : 'stop')}data: [DONE]\n\n`,
      { headers: { 'Content-Type': 'text/event-stream' } },
    )
  },
})

try {
  const child = Bun.spawn([resolve(executable), '--smoke-test', '--result-file', resultFile], {
    stdin: 'pipe',
    stdout: 'ignore',
    stderr: 'inherit',
  })
  const timeout = setTimeout(() => child.kill(), 120_000)
  child.stdin.write(
    JSON.stringify({
      endpoint: `http://127.0.0.1:${server.port}/v1`,
      model: 'signal-test',
      token,
      objective: 'Compare commercial positioning',
      audience: 'Strategy',
      mode: 'Strategic brief',
      records: [
        { id: 's1', title: 'Evaluation evidence one' },
        { id: 's2', title: 'Evaluation evidence two' },
      ],
    }),
  )
  child.stdin.end()
  const code = await child.exited
  clearTimeout(timeout)
  assert.equal(code, 0, `Expected research worker to succeed after ${calls} inference requests`)
  const brief = JSON.parse(await readFile(resultFile, 'utf8')) as { title: string; text: string }
  assert.equal(brief.title, 'Competitive landscape brief')
  assert(brief.text.includes('Evidence review'))
  assert(calls >= 2, 'Strategic brief should retrieve evidence before drafting')
  console.log('Embedded OpenCode verified against the loopback inference fixture.')
} finally {
  await server.stop(true)
  await rm(outputDir, { force: true, recursive: true })
}
