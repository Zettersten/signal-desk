import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Bookmark, Clipboard, Highlighter, Quote, Search, Trash2 } from 'lucide-react'
import { listen } from '@tauri-apps/api/event'
import { exportBrief, signalBrief } from '../export'
import { useIntelligence } from '../catalog'
import type { Competitor, Publisher, Signal } from '../data'
import {
  excerptFromOffsets,
  paragraphSegments,
  saveHighlight,
  deleteHighlight,
  useHighlights,
  type Excerpt,
  type Highlight,
} from '../highlights'
import { useLocal, type RecordNotes } from '../local'
import { copyText, desktop, openDetail, openWorkspace, setReaderTitle } from '../native'
import { TitleBar } from '../TitleBar'
import { handleListNavigation } from '../desktop-keys'
import { recordJson } from '../record-json'
import { RowMenu } from '../ui'
import { EntityMark, WebsiteButton } from './Profiles'

function ReaderFrame({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div className="reader-frame">
      {desktop && <TitleBar />}
      <main className={className}>{children}</main>
    </div>
  )
}

export function Scrapbook() {
  const { entries, error, loading } = useHighlights()
  const [query, setQuery] = useState('')
  const [openError, setOpenError] = useState(false)
  const [notesOnly, setNotesOnly] = useState(false)
  const [oldest, setOldest] = useState(false)
  const [deleting, setDeleting] = useState<Highlight | null>(null)
  const [working, setWorking] = useState(false)
  const [feedback, setFeedback] = useState('')
  const shown = entries.filter(
    (h) =>
      (!notesOnly || h.note.trim()) &&
      `${h.quote} ${h.note} ${h.recordTitle}`.toLowerCase().includes(query.trim().toLowerCase()),
  )
  if (oldest) shown.reverse()
  const open = (h: Highlight) => {
    setOpenError(false)
    void openDetail('highlight', h.id).catch(() => setOpenError(true))
  }
  return (
    <div className="library-content scrapbook">
      <header className="library-heading">
        <span className="library-symbol">
          <Quote />
        </span>
        <div>
          <h1>Highlights</h1>
          <p>A scrapbook of quoted evidence and your notes.</p>
        </div>
      </header>
      <div className="scrapbook-toolbar">
        <label className="library-search">
          <Search size={15} />
          <input
            type="search"
            aria-label="Search highlights"
            placeholder="Search quotes, notes and records"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label className="check-label">
          <input type="checkbox" checked={notesOnly} onChange={(e) => setNotesOnly(e.target.checked)} /> With
          notes
        </label>
        <select
          aria-label="Sort highlights"
          value={oldest ? 'oldest' : 'newest'}
          onChange={(e) => setOldest(e.target.value === 'oldest')}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
      <p className="reader-tip" role="status">
        {feedback || `${shown.length} ${shown.length === 1 ? 'highlight' : 'highlights'}`}
      </p>
      {deleting && (
        <div className="highlight-confirm" role="group" aria-label="Confirm highlight deletion">
          <span>Delete this highlight and its note?</span>
          <button className="button" disabled={working} onClick={() => setDeleting(null)}>
            Cancel
          </button>
          <button
            className="button error"
            disabled={working}
            onClick={() => {
              setWorking(true)
              void deleteHighlight(deleting.id)
                .then(() => {
                  setDeleting(null)
                  setFeedback('Highlight deleted.')
                })
                .catch(() => setFeedback('Could not delete the highlight.'))
                .finally(() => setWorking(false))
            }}
          >
            Delete permanently
          </button>
        </div>
      )}
      {(error || openError) && (
        <p role="alert" className="error">
          {error || 'Could not open the highlight window.'}
        </p>
      )}
      {loading && <p role="status">Loading highlights…</p>}
      {!loading && !error && !shown.length && (
        <p className="library-empty">
          {entries.length
            ? 'No highlights match your search.'
            : 'Select text in a record, then right-click and choose Add to Highlights.'}
        </p>
      )}
      <ul className="scrapbook-list" onKeyDown={handleListNavigation}>
        {shown.map((h) => (
          <RowMenu
            key={h.id}
            actions={[
              { label: 'Open Highlight', run: () => open(h) },
              {
                label: 'Copy Quote',
                run: () => {
                  void copyText(h.quote)
                    .then(() => setFeedback('Quote copied.'))
                    .catch(() => setFeedback('Could not copy the quote.'))
                },
              },
              {
                label: 'Open Source Record',
                run: () => {
                  void openDetail('record', h.recordId, h.id).catch(() =>
                    setFeedback('Could not open the source record.'),
                  )
                },
              },
              { label: 'Delete Highlight…', run: () => setDeleting(h) },
            ]}
          >
            <li>
              <button data-list-row onClick={() => open(h)}>
                <Quote size={17} />
                <span>
                  <strong>{h.quote}</strong>
                  <small>
                    {h.recordTitle} <time dateTime={h.createdAt}>{h.createdAt.slice(0, 10)}</time>
                  </small>
                  {h.note && <span className="scrap-note">{h.note}</span>}
                </span>
                <ArrowUpRight size={15} />
              </button>
            </li>
          </RowMenu>
        ))}
      </ul>
    </div>
  )
}

export function RecordWindow({ id, quoteId }: { id: string; quoteId?: string }) {
  const source = useIntelligence()
  const [record, setRecord] = useState<Signal | null>()
  const [error, setError] = useState('')
  const [target, setTarget] = useState(quoteId)
  // undefined = loading, null = not in the catalog
  const [competitor, setCompetitor] = useState<Competitor | null | undefined>(undefined)
  const competitorId = record?.competitorId
  useEffect(() => {
    if (!competitorId) return
    const abort = new AbortController()
    void source
      .loadCatalog(abort.signal)
      .then((catalog) => {
        if (!abort.signal.aborted)
          setCompetitor(catalog.competitors.find((company) => company.id === competitorId) ?? null)
      })
      .catch(() => setCompetitor(null))
    return () => abort.abort()
  }, [source, competitorId])
  const [publisher, setPublisher] = useState<Publisher | null | undefined>(undefined)
  const publisherId = record?.publisherId
  useEffect(() => {
    if (!publisherId) return
    const abort = new AbortController()
    void source
      .loadCatalog(abort.signal)
      .then((catalog) => {
        if (!abort.signal.aborted)
          setPublisher(catalog.publishers.find((item) => item.id === publisherId) ?? null)
      })
      .catch(() => setPublisher(null))
    return () => abort.abort()
  }, [source, publisherId])
  // undefined = loading, null = no summary available
  const [summary, setSummary] = useState<string | null | undefined>(undefined)
  useEffect(() => {
    const abort = new AbortController()
    setSummary(undefined)
    void source
      .loadSummary(id, abort.signal)
      .then((text) => {
        if (!abort.signal.aborted) setSummary(text)
      })
      .catch(() => {
        if (!abort.signal.aborted) setSummary(null)
      })
    return () => abort.abort()
  }, [source, id])
  useEffect(() => {
    const abort = new AbortController()
    setError('')
    setRecord(undefined)
    const load = source.loadRecord
      ? source.loadRecord(id, abort.signal)
      : source.loadCatalog(abort.signal).then((data) => data.records.find((r) => r.id === id) ?? null)
    void load
      .then((data) => {
        if (!abort.signal.aborted) setRecord(data)
      })
      .catch((cause: unknown) => {
        if (!abort.signal.aborted)
          setError(cause instanceof Error ? cause.message : 'Could not load this record.')
      })
    return () => abort.abort()
  }, [source, id])
  useEffect(() => {
    if (!desktop) return
    let active = true
    let unlisten: (() => void) | undefined
    void listen<string>('record-quote', (e) => {
      setTarget(e.payload)
      document.getElementById(`quote-${e.payload}`)?.scrollIntoView({ block: 'center' })
    })
      .then((stop) => {
        if (active) unlisten = stop
        else stop()
      })
      .catch(() => undefined)
    return () => {
      active = false
      unlisten?.()
    }
  }, [])
  return (
    <ReaderFrame className="reader-window">
      {error ? (
        <p className="library-empty" role="alert">
          {error}
        </p>
      ) : record ? (
        <Article
          record={record}
          target={target}
          competitor={competitor}
          publisher={publisher}
          summary={summary}
        />
      ) : (
        <p className="library-empty" role="status">
          {record === null ? 'This record is not in the catalog.' : 'Loading record…'}
        </p>
      )}
    </ReaderFrame>
  )
}

function Article({
  record,
  target,
  competitor,
  publisher,
  summary,
}: {
  record: Signal
  target?: string
  competitor: Competitor | null | undefined
  publisher: Publisher | null | undefined
  summary: string | null | undefined
}) {
  const { entries, error, loading } = useHighlights()
  const saved = entries.filter((h) => h.recordId === record.id)
  const [notes, setNotes] = useLocal<RecordNotes>('signal.notes', {})
  const [selected, setSelected] = useState<Excerpt | null>(null)
  const [feedback, setFeedback] = useState('')
  const [saving, setSaving] = useState(false)
  const prose = useRef<HTMLDivElement>(null)
  const lastJump = useRef<string | undefined>(undefined)
  const note = notes[record.id]
  useEffect(() => {
    setReaderTitle(record.title)
  }, [record.title])
  useEffect(() => {
    if (target && lastJump.current !== target) {
      const mark = document.getElementById(`quote-${target}`)
      if (mark) {
        mark.scrollIntoView({ block: 'center' })
        lastJump.current = target
      }
    }
  }, [target, entries])
  useEffect(() => {
    const readSelection = () => {
      const selection = document.getSelection()
      if (!selection?.rangeCount || selection.isCollapsed) {
        setSelected(null)
        return
      }
      const range = selection.getRangeAt(0)
      const paragraph = range.startContainer.parentElement?.closest<HTMLElement>('[data-paragraph]')
      if (!paragraph || !paragraph.contains(range.endContainer) || !prose.current?.contains(paragraph)) {
        setSelected(null)
        return
      }
      const item = record.paragraphs.find((p) => p.id === paragraph.dataset.paragraph)
      if (!item) return
      const before = document.createRange()
      before.selectNodeContents(paragraph)
      before.setEnd(range.startContainer, range.startOffset)
      const start = before.toString().length
      setSelected(excerptFromOffsets(item, start, start + range.toString().length))
    }
    document.addEventListener('selectionchange', readSelection)
    return () => document.removeEventListener('selectionchange', readSelection)
  }, [record])
  async function capture(excerpt = selected) {
    if (!excerpt || saving) return
    const existing = saved.find(
      (h) =>
        h.paragraphId === excerpt.paragraphId &&
        h.start === excerpt.start &&
        h.end === excerpt.end &&
        h.quote === excerpt.quote,
    )
    if (existing) {
      setFeedback('This quote is already in Highlights.')
      return
    }
    setSaving(true)
    try {
      await saveHighlight({
        ...excerpt,
        id: crypto.randomUUID(),
        recordId: record.id,
        recordTitle: record.title,
        note: '',
        createdAt: new Date().toISOString(),
      })
      document.getSelection()?.removeAllRanges()
      setSelected(null)
      setFeedback('Saved to Highlights.')
    } catch {
      setFeedback('Could not save this highlight. Try again.')
    } finally {
      setSaving(false)
    }
  }
  const doAction = (action: Promise<unknown>, message: string) =>
    void action.catch(() => setFeedback(message))
  return (
    <>
      <div className="reader-tools">
        <p className="reader-tools-title">{record.title}</p>
        <button
          className="button"
          onClick={() =>
            void copyText(JSON.stringify(recordJson(record, { competitor, publisher, summary: summary ?? undefined }), null, 2))
              .then(() => setFeedback('Record JSON copied.'))
              .catch(() => setFeedback('Could not copy the record.'))
          }
        >
          <Clipboard size={15} />
          Copy JSON
        </button>
        <button
          className="button"
          aria-pressed={!!note?.saved}
          onClick={() =>
            setNotes((old) => ({ ...old, [record.id]: { ...old[record.id], saved: !old[record.id]?.saved } }))
          }
        >
          <Bookmark size={15} />
          {note?.saved ? 'Bookmarked' : 'Bookmark'}
        </button>
        <button
          className="button"
          onClick={() => doAction(exportBrief(signalBrief([record]), 'PDF'), 'Could not export this record.')}
          aria-label="Export record as PDF"
        >
          PDF
        </button>
        <button
          className="button primary"
          disabled={!selected || saving}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => void capture()}
        >
          <Highlighter size={15} />
          {saving ? 'Saving…' : 'Add to Highlights'}
        </button>
      </div>
      <div className="reader-layout">
        <article className="reader-paper">
          {record.image ? (
            <figure className="reader-hero">
              <img src={record.image.src} alt={record.image.alt} />
              <figcaption>{record.image.caption}</figcaption>
            </figure>
          ) : (
            <div className="reader-hero reader-hero-empty">No hero image for this record</div>
          )}
          <header>
            <div className="article-meta">
              <span className="category">{record.category}</span>
            </div>
            <h1>{record.title}</h1>
            <div className="article-byline">
              <button
                className="library-link"
                onClick={() =>
                  doAction(
                    openWorkspace(`publisher:${record.publisherId}`),
                    'Could not open publisher profile.',
                  )
                }
              >
                {record.publisher} <ArrowUpRight size={13} />
              </button>
              <time dateTime={record.publishedAt}>{record.publishedAt.slice(0, 10)}</time>
              <span>{record.importance}% importance</span>
            </div>
          </header>
          {summary && (
            <section className="reader-summary" aria-labelledby="reader-summary-heading">
              <h2 id="reader-summary-heading">Summary</h2>
              <p>{summary}</p>
            </section>
          )}
          <RowMenu
            actions={
              selected
                ? [
                    { label: 'Add to Highlights', disabled: saving, run: () => void capture(selected) },
                    {
                      label: 'Copy Selected Text',
                      run: () => doAction(copyText(selected.quote), 'Could not copy the selection.'),
                    },
                  ]
                : []
            }
          >
            <div className="article-body" ref={prose}>
              {record.paragraphs.map((paragraph) => {
                const seen = new Set<string>()
                return (
                  <p key={paragraph.id} data-paragraph={paragraph.id}>
                    {paragraphSegments(paragraph, saved).map((segment) => {
                      const anchors = segment.highlights.filter((id) => !seen.has(id))
                      anchors.forEach((id) => seen.add(id))
                      return segment.highlights.length ? (
                        <mark
                          key={segment.start}
                          className={target && segment.highlights.includes(target) ? 'target-quote' : ''}
                        >
                          {anchors.map((id) => (
                            <span key={id} id={`quote-${id}`} className="quote-anchor" />
                          ))}
                          {segment.text}
                        </mark>
                      ) : (
                        <span key={segment.start}>{segment.text}</span>
                      )
                    })}
                  </p>
                )
              })}
            </div>
          </RowMenu>
          <p className="reader-tip">
            Select text within one paragraph, then right-click to add it to Highlights.
          </p>
          {target &&
            !loading &&
            !record.paragraphs.some((paragraph) =>
              paragraphSegments(paragraph, saved).some((segment) => segment.highlights.includes(target)),
            ) && (
              <p className="reader-tip" role="status">
                The saved passage could not be matched to this version of the article. The original quote is
                still in Highlights.
              </p>
            )}
          {(feedback || error) && (
            <p className="reader-tip" role="status">
              {feedback || error}
            </p>
          )}
          <div className="article-links">
            <button
              className="button"
              onClick={() =>
                doAction(
                  openWorkspace(`competitor:${record.competitorId}`),
                  'Could not open competitor profile.',
                )
              }
            >
              {record.company} <ArrowUpRight size={14} />
            </button>
            <button
              className="button"
              onClick={() => doAction(openWorkspace('Highlights'), 'Could not open Highlights.')}
            >
              Highlights <ArrowUpRight size={14} />
            </button>
            {record.url && <WebsiteButton url={record.url} text="Original source" />}
          </div>
          <label className="reader-field">
            Record tags
            <input
              defaultValue={note?.tags?.join(', ')}
              maxLength={300}
              placeholder="Comma-separated tags"
              onChange={(e) => {
                const tags = [
                  ...new Set(
                    e.currentTarget.value
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean),
                  ),
                ]
                setNotes((old) => ({ ...old, [record.id]: { ...old[record.id], tags } }))
              }}
            />
          </label>
          {note?.highlight && (
            <details className="legacy-note">
              <summary>Note saved in an earlier version</summary>
              <p>{note.highlight}</p>
            </details>
          )}
        </article>
        <div className="reader-side" aria-busy={competitor === undefined || publisher === undefined}>
          {competitor === undefined ? (
            <SkeletonCard label="Competitor" />
          ) : (
            competitor && (
              <aside className="reader-card" aria-label="Competitor">
                <EntityMark entity={competitor} />
                <h2>{competitor.name}</h2>
                <p>{competitor.overview}</p>
                <button
                  className="button"
                  onClick={() =>
                    doAction(
                      openWorkspace(`competitor:${competitor.id}`),
                      'Could not open competitor profile.',
                    )
                  }
                >
                  Open competitor profile <ArrowUpRight size={14} />
                </button>
              </aside>
            )
          )}
          {publisher === undefined ? (
            <SkeletonCard label="Publisher" />
          ) : (
            publisher && (
              <aside className="reader-card" aria-label="Publisher">
                <EntityMark entity={publisher} />
                <h2>{publisher.name}</h2>
                <button
                  className="button"
                  onClick={() =>
                    doAction(openWorkspace(`publisher:${publisher.id}`), 'Could not open publisher profile.')
                  }
                >
                  Open publisher profile <ArrowUpRight size={14} />
                </button>
                {publisher.website && <WebsiteButton url={publisher.website} text="Publisher website" />}
              </aside>
            )
          )}
        </div>
      </div>
    </>
  )
}

function SkeletonCard({ label }: { label: string }) {
  return (
    <div className="reader-card skeleton-card" aria-hidden="true">
      <span className="sr-only">Loading {label.toLowerCase()}</span>
      <span className="skeleton skeleton-mark" />
      <span className="skeleton skeleton-line skeleton-line-title" />
      <span className="skeleton skeleton-line" />
      <span className="skeleton skeleton-line skeleton-line-short" />
    </div>
  )
}

export function HighlightWindow({ id }: { id: string }) {
  const { entries, error, loading } = useHighlights()
  const entry = entries.find((h) => h.id === id)
  return (
    <ReaderFrame className="reader-window highlight-window">
      {entry ? (
        <HighlightEditor key={id} entry={entry} />
      ) : (
        <p className="library-empty" role="status">
          {error || (loading ? 'Loading highlight…' : 'This highlight is not in your scrapbook.')}
        </p>
      )}
    </ReaderFrame>
  )
}

function HighlightEditor({ entry }: { entry: Highlight }) {
  useEffect(() => {
    setReaderTitle(`Highlight: ${entry.recordTitle}`)
  }, [entry.recordTitle])
  const [note, setNote] = useState(entry.note)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  async function remove() {
    if (busy || deleting) return
    setDeleting(true)
    setStatus('')
    try {
      await deleteHighlight(entry.id)
      if (!desktop) window.close()
    } catch {
      setStatus('Could not delete the highlight. Try again.')
      setDeleting(false)
    }
  }
  return (
    <article className="reader-paper">
      <h1>Highlight</h1>
      <blockquote className="saved-quotation">{entry.quote}</blockquote>
      <p className="reader-tip">
        {entry.recordTitle} / {entry.createdAt.slice(0, 10)}
      </p>
      <div className="article-links">
        <button
          className="button"
          onClick={() =>
            void copyText(entry.quote)
              .then(() => setStatus('Quote copied.'))
              .catch(() => setStatus('Could not copy the quote.'))
          }
        >
          <Clipboard size={15} /> Copy quote
        </button>
        <button
          className="button"
          onClick={() =>
            void openDetail('record', entry.recordId, entry.id).catch(() =>
              setStatus('Could not open the source record.'),
            )
          }
        >
          Open source record <ArrowUpRight size={14} />
        </button>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (busy || confirmDelete || deleting) return
          setBusy(true)
          void saveHighlight({ ...entry, note }, true)
            .then(() => setStatus('Note saved.'))
            .catch(() => setStatus('Could not save the note.'))
            .finally(() => setBusy(false))
        }}
      >
        <label className="reader-field">
          Notes
          <textarea
            rows={5}
            maxLength={3000}
            value={note}
            onChange={(e) => {
              setNote(e.target.value)
              setStatus('')
            }}
            placeholder="What does this quote support?"
          />
        </label>
        <button
          className="button primary"
          disabled={busy || confirmDelete || deleting || note === entry.note}
        >
          {busy ? 'Saving…' : 'Save note'}
        </button>
      </form>
      <div className="article-links">
        {confirmDelete ? (
          <>
            <span id="delete-highlight-warning">Delete this highlight and its saved note?</span>
            <button className="button" disabled={deleting} onClick={() => setConfirmDelete(false)}>
              Cancel
            </button>
            <button
              className="button error"
              aria-describedby="delete-highlight-warning"
              disabled={deleting}
              onClick={() => void remove()}
            >
              {deleting ? 'Deleting…' : 'Delete permanently'}
            </button>
          </>
        ) : (
          <button className="button" disabled={busy} onClick={() => setConfirmDelete(true)}>
            <Trash2 size={15} /> Delete highlight…
          </button>
        )}
      </div>
      {status && (
        <p className="reader-tip" role="status">
          {status}
        </p>
      )}
    </article>
  )
}
