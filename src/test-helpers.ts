import type { Catalog, Competitor, Publisher, Signal } from './data'

export const signal = (overrides: Partial<Signal> = {}): Signal => ({
  id: 'signal-1',
  competitorId: 'acme',
  publisherId: 'press',
  company: 'Acme',
  publisher: 'Press',
  title: 'Acme launches a satellite',
  summary: 'Launch announced.',
  paragraphs: [
    { id: 'summary', text: 'Launch announced.' },
    { id: 'context', text: 'Context for the launch.' },
  ],
  publishedAt: '2026-11-24T08:00:00Z',
  category: 'Space Infrastructure',
  importance: 80,
  time: '08:00',
  mark: 'A',
  tone: 'mint',
  ...overrides,
})

export const competitor = (overrides: Partial<Competitor> = {}): Competitor => ({
  id: 'acme',
  name: 'Acme',
  mark: 'A',
  tone: 'mint',
  website: 'https://acme.example',
  overview: 'Acme operates a test constellation.',
  image: { src: '/media/acme.png', alt: 'Acme', caption: 'Acme' },
  capabilities: [
    {
      name: 'Space-based RF geolocation',
      category: 'RF Analytics',
      status: 'Core offering',
      description: 'Geolocation.',
    },
  ],
  financials: [{ label: 'Market value', value: 'USD 330M', period: '2026', detail: 'Reported.' }],
  activity: [],
  ...overrides,
})

export const publisher = (overrides: Partial<Publisher> = {}): Publisher => ({
  id: 'press',
  name: 'Press',
  mark: 'P',
  tone: 'blue',
  website: 'https://press.example',
  ...overrides,
})

export const catalog = (overrides: Partial<Catalog> = {}): Catalog => ({
  records: [signal()],
  competitors: [competitor()],
  publishers: [publisher()],
  mode: 'live',
  ...overrides,
})
