import { describe, expect, it } from 'vitest'
import { apiTransport } from './api-transport'
import { httpIntelligenceSource } from './catalog'

// Opt in explicitly. This test only reads data and never submits a brief, so no paid AI calls run.
const local = process.env.SIGNAL_DESK_TEST_LOCAL_API
describe.runIf(!!local)('local .NET API integration', () => {
  it('reads readiness and catalog data, revalidates the catalog, and opens a record', async () => {
    const url = new URL(local!)
    expect(['localhost', '127.0.0.1', '[::1]']).toContain(url.hostname)
    const responses: number[] = []
    const source = httpIntelligenceSource(
      apiTransport(url.origin, async (...args) => {
        const response = await fetch(...args)
        responses.push(response.status)
        return response
      }),
    )
    expect(await source.checkConnection?.()).toEqual({ status: 'ready', mode: 'live' })
    const catalog = await source.loadCatalog()
    expect(catalog.mode).toBe('live')
    expect(catalog.records).not.toHaveLength(0)
    expect(await source.loadCatalog()).toEqual(catalog)
    expect(responses).toContain(304)
    const record = catalog.records[0]
    expect(await source.loadRecord?.(record.id)).toEqual(record)
    expect(await source.loadRecord?.('missing-integration-test')).toBeNull()
  })
})
