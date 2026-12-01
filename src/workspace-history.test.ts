import { describe, expect, it } from 'vitest'
import { navigateHistory, workspaceHistory } from './workspace-history'
import { nextZoom } from './desktop-zoom'
import { quickItems } from './QuickOpen'
import { catalog, competitor, publisher, signal } from './test-helpers'

describe('desktop workspace', () => {
  it('moves back and forward and drops the forward branch on a new visit', () => {
    const start = workspaceHistory('All signals')
    const opened = navigateHistory(navigateHistory(start, { visit: 'Competitors' }), {
      visit: 'competitor:acme',
    })
    const back = navigateHistory(opened, 'back')
    expect(back.current).toBe('Competitors')
    expect(navigateHistory(back, 'forward')).toEqual(opened)
    expect(navigateHistory(back, { visit: 'Highlights' }).forward).toEqual([])
    expect(navigateHistory(start, 'back')).toBe(start)
  })
  it('bounds text zoom and restores actual size', () => {
    expect(nextZoom(150, 'in')).toBe(150)
    expect(nextZoom(80, 'out')).toBe(80)
    expect(nextZoom(110, 'reset')).toBe(100)
    expect(nextZoom(100, 'in')).toBe(110)
  })
  it('suggests recent records and finds records, companies and publishers', () => {
    const quick = catalog({
      records: [
        signal({ id: 'r1', title: 'Maritime licensing options compared' }),
        signal({ id: 'r2', title: 'Radar tasking expands' }),
      ],
      competitors: [competitor({ name: 'Unseenlabs' })],
      publishers: [publisher({ name: 'SpaceNews' })],
    })
    expect(quickItems(quick, '', ['missing', 'r2', 'r2'])[0].id).toBe('r2')
    expect(quickItems(quick, 'Unseenlabs', [])[0].kind).toBe('Competitor')
    expect(quickItems(quick, 'SpaceNews', [])[0].kind).toBe('Publisher')
    expect(quickItems(quick, 'licensing options', [])[0].kind).toBe('Record')
  })
})
