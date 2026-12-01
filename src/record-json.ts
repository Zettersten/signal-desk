import type { Competitor, Publisher, Signal } from './data'

type RecordContext = {
  competitor?: Competitor | null
  publisher?: Publisher | null
  summary?: string
}

export function recordJson(record: Signal, { competitor, publisher, summary }: RecordContext) {
  const publisherWebsite = publisher?.website ?? null
  const competitorWebsite = competitor?.website ?? null
  return {
    id: record.id,
    title: record.title,
    publishedAt: record.publishedAt,
    category: record.category,
    importance: record.importance,
    summary: record.summary,
    aiSummary: summary ?? null,
    text: record.paragraphs.map((paragraph) => paragraph.text),
    source: {
      publisher: publisher?.name ?? record.publisher,
      url: record.url ?? null,
    },
    competitor: {
      id: competitor?.id ?? record.competitorId,
      name: competitor?.name ?? record.company,
    },
    image: record.image ?? null,
    links: {
      source: record.url ?? null,
      publisherWebsite,
      competitorWebsite,
    },
  }
}
