import { describe, expect, it, vi } from 'vitest'
import { apiTransport } from './api-transport'
import { httpIntelligenceSource } from './catalog'
import { catalog, signal } from './test-helpers'

describe('Signal Desk API transport', () => {
  it('uses readiness to diagnose a catalog failure hidden by CORS', async () => {
    const fetcher = vi
      .fn<typeof fetch>()
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce(Response.json({ title: 'Hosted persistence not configured.' }, { status: 503 }))
    const source = httpIntelligenceSource(apiTransport('http://localhost:5188', fetcher))
    await expect(source.loadCatalog()).rejects.toThrow('Hosted persistence not configured. (HTTP 503)')
    expect(fetcher.mock.calls.map(([url]) => new URL(String(url)).pathname)).toEqual([
      '/v1/catalog',
      '/health/ready',
    ])
  })
  it('uses the configured origin, reuses ETags, and handles 304', async () => {
    const body = catalog()
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json(body, { headers: { ETag: '"v1"' } }))
      .mockResolvedValueOnce(new Response(null, { status: 304 }))
    const source = httpIntelligenceSource(apiTransport('http://localhost:5188', fetcher))
    const first = await source.loadCatalog()
    const second = await source.loadCatalog()
    expect(first).toEqual(second)
    expect(String(fetcher.mock.calls[0][0])).toBe('http://localhost:5188/v1/catalog')
    expect(new Headers(fetcher.mock.calls[1][1]?.headers).get('If-None-Match')).toBe('"v1"')
  })

  it('surfaces provider errors', async () => {
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ title: 'Live AI is disabled.' }, { status: 503 }))
    const source = httpIntelligenceSource(apiTransport('http://localhost:5188', fetcher))
    await expect(
      source.createBrief({ records: [], objective: 'Test', audience: 'Executive team', mode: 'Explain' }),
    ).rejects.toThrow('Live AI is disabled.')
  })

  it('rejects insecure hosted origins and credential-bearing URLs', () => {
    expect(() => apiTransport('http://example.com')).toThrow()
    expect(() => apiTransport('https://user:password@example.com')).toThrow()
  })

  it('uses readiness and record endpoints without loading the catalog, and handles 404 and 503', async () => {
    const record = signal()
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ title: 'Hosted persistence not configured.' }, { status: 503 }))
      .mockResolvedValueOnce(Response.json(record))
      .mockResolvedValueOnce(new Response(null, { status: 404 }))
    const source = httpIntelligenceSource(apiTransport('http://localhost:5188', fetcher))
    expect(source.connection?.maxBriefRecords).toBe(20)
    await expect(source.checkConnection?.()).rejects.toThrow('Hosted persistence not configured. (HTTP 503)')
    await expect(source.loadRecord?.(record.id)).resolves.toEqual(record)
    await expect(source.loadRecord?.('missing')).resolves.toBeNull()
    await expect(source.loadRecord?.('../private')).resolves.toBeNull()
    expect(fetcher.mock.calls.map(([url]) => new URL(String(url)).pathname)).toEqual([
      '/health/ready',
      `/v1/signals/${record.id}`,
      '/v1/signals/missing',
    ])
    await expect(
      apiTransport('http://localhost:5188', fetcher).fetch('/v1/ingestion/runs', { method: 'POST' }),
    ).rejects.toThrow('Unknown intelligence API path')
  })

  it('resolves API media URLs and rejects catalogs with unlinked records', async () => {
    const body = catalog()
    body.competitors[0].image.src = '/media/profile-placeholder.svg'
    const fetcher = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json(body))
    const source = httpIntelligenceSource(apiTransport('http://localhost:5188', fetcher))
    expect((await source.loadCatalog()).competitors[0].image.src).toBe(
      'http://localhost:5188/media/profile-placeholder.svg',
    )
    fetcher.mockResolvedValueOnce(Response.json({ ...body, publishers: [] }))
    await expect(source.loadCatalog()).rejects.toThrow('incompatible catalog')
  })
})
