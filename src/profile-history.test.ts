import { describe, expect, it } from 'vitest'
import type { IntelligenceSource } from './catalog'
import type { Catalog } from './data'
import { localProfileHistory, observeProfiles, trackedIntelligenceSource } from './profile-history'
import { catalog, competitor } from './test-helpers'

const day1 = '2026-11-24T08:00:00.000Z'
const day2 = '2026-11-25T08:00:00.000Z'

function storage() {
  const data = new Map<string, string>()
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value)
    },
  }
}

describe('persisted profile history', () => {
  it('records a capability position change and a profile edit without changing the evidence list', () => {
    const store = localProfileHistory(storage())
    const base = catalog()
    observeProfiles(base, store, day1)
    const next = structuredClone(base)
    next.competitors[0].capabilities[0].status = 'Watch'
    next.competitors[0].overview += ' Profile reviewed.'
    const result = observeProfiles(next, store, day2)
    expect(result.records).toEqual(base.records)
    expect(result.competitors[0].activity.slice(0, 2)).toEqual([
      {
        date: day2,
        title: 'Capabilities changed',
        details: 'Space-based RF geolocation: RF Analytics / Core offering → RF Analytics / Watch.',
      },
      { date: day2, title: 'Profile details changed', details: 'Overview updated.' },
    ])
  })

  it('records a refresh change, reloads it from storage, and does not duplicate it', async () => {
    const adapter = storage()
    let current: Catalog = catalog()
    let date = day1
    const source: IntelligenceSource = {
      loadCatalog: async () => structuredClone(current),
      loadSummary: async () => null,
      createBrief: async () => {
        throw new Error('Not used in this test')
      },
    }
    const tracked = () =>
      trackedIntelligenceSource(
        source,
        localProfileHistory(adapter),
        () => {
          throw Error('Storage failed')
        },
        () => new Date(date),
      )
    const financialChanges = (c: Catalog) =>
      c.competitors[0].activity.filter((event) => event.title === 'Financials changed')

    expect(financialChanges(await tracked().loadCatalog())).toEqual([])
    current = catalog({
      competitors: [
        competitor({ financials: [{ label: 'Market value', value: 'USD 365M', period: '2026', detail: 'Reported.' }] }),
      ],
    })
    date = day2
    expect(financialChanges(await tracked().loadCatalog())).toEqual([
      {
        date: day2,
        title: 'Financials changed',
        details: 'Market value: USD 330M / 2026 → USD 365M / 2026.',
      },
    ])
    expect(financialChanges(await tracked().loadCatalog())).toHaveLength(1)
  })

  it('ignores ordering and upstream activity changes', () => {
    const store = localProfileHistory(storage())
    const base = catalog({
      competitors: [
        competitor({
          capabilities: [
            { name: 'Radar', category: 'RF Analytics', status: 'Core offering', description: 'Radar.' },
            { name: 'Maritime', category: 'Maritime Analytics', status: 'Watch', description: 'Maritime.' },
          ],
        }),
      ],
    })
    observeProfiles(base, store, day1)
    const reordered = structuredClone(base)
    reordered.competitors[0].capabilities.reverse()
    reordered.competitors[0].activity = []
    expect(observeProfiles(reordered, store, day2).competitors[0].activity).toHaveLength(0)
  })
})
