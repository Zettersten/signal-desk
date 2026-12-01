import { describe, it, expect } from 'vitest'
import { sortSignals } from './data'
import { signalBrief } from './export'
import { signal } from './test-helpers'

describe('signal ordering', () => {
  const records = [
    signal({ id: 'a', company: 'Acme', importance: 40, publishedAt: '2026-11-24T08:00:00Z' }),
    signal({ id: 'b', company: 'Zeta', importance: 90, publishedAt: '2026-11-25T08:00:00Z' }),
  ]
  it('orders by importance, company or recency without mutating the source', () => {
    expect(sortSignals(records, 'Highest importance').map((r) => r.id)).toEqual(['b', 'a'])
    expect(sortSignals(records, 'Company A–Z').map((r) => r.id)).toEqual(['a', 'b'])
    expect(sortSignals(records, 'Latest first').map((r) => r.id)).toEqual(['b', 'a'])
    expect(records.map((r) => r.id)).toEqual(['a', 'b'])
  })
  it('builds a plain-text brief that includes importance', () => {
    expect(signalBrief([records[1]]).text).toContain('90% importance')
  })
})
