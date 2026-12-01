import { describe, expect, it } from 'vitest'
import type { Signal } from './data'
import { recordJson } from './record-json'

const record = {
  id: 'signal-1',
  competitorId: 'acme',
  publisherId: 'trade-press',
  company: 'Acme',
  publisher: 'Trade Press',
  title: 'Acme launches a satellite',
  summary: 'Launch announced.',
  paragraphs: [
    { id: 'p1', text: 'First paragraph.' },
    { id: 'p2', text: 'Second paragraph.' },
  ],
  publishedAt: '2026-01-02T08:00:00Z',
  category: 'Space Infrastructure',
  importance: 80,
  time: '08:00',
  mark: 'A',
  tone: 'mint',
  url: 'https://example.com/acme',
} satisfies Signal

describe('recordJson', () => {
  it('includes source, links, and the AI summary when available', () => {
    const json = recordJson(record, {
      competitor: { id: 'acme', name: 'Acme Space', website: 'https://acme.example' } as never,
      publisher: { id: 'trade-press', name: 'Trade Press', website: 'https://press.example' } as never,
      summary: 'One paragraph.',
    })

    expect(json.aiSummary).toBe('One paragraph.')
    expect(json.text).toEqual(['First paragraph.', 'Second paragraph.'])
    expect(json.source).toEqual({ publisher: 'Trade Press', url: 'https://example.com/acme' })
    expect(json.competitor).toEqual({ id: 'acme', name: 'Acme Space' })
    expect(json.links).toEqual({
      source: 'https://example.com/acme',
      publisherWebsite: 'https://press.example',
      competitorWebsite: 'https://acme.example',
    })
    expect(() => JSON.parse(JSON.stringify(json))).not.toThrow()
  })

  it('falls back to record fields and nulls while entities are loading', () => {
    const json = recordJson({ ...record, url: undefined }, { competitor: undefined, publisher: undefined })

    expect(json.aiSummary).toBeNull()
    expect(json.image).toBeNull()
    expect(json.source).toEqual({ publisher: 'Trade Press', url: null })
    expect(json.competitor).toEqual({ id: 'acme', name: 'Acme' })
    expect(json.links).toEqual({ source: null, publisherWebsite: null, competitorWebsite: null })
  })
})
