import React, { useEffect, useReducer, useRef, useState } from 'react'
import {
  Activity,
  ArrowDownUp,
  ArrowRight,
  ArrowLeft,
  Bell,
  Bookmark,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clipboard,
  Download,
  Ellipsis,
  ExternalLink,
  Folder,
  FolderPlus,
  Globe2,
  Inbox,
  Mail,
  Newspaper,
  PanelLeft,
  Plus,
  Quote,
  Radar,
  RefreshCw,
  Satellite,
  Search,
  Settings,
  Share2,
  SlidersHorizontal,
  Sparkles,
  SquareArrowOutUpRight,
  X,
} from 'lucide-react'
import { listen } from '@tauri-apps/api/event'
import { invoke } from '@tauri-apps/api/core'
import { categories, sortSignals, type Catalog, type Order, type Signal } from './data'
import { useIntelligence } from './catalog'
import { NotificationSettings } from './NotificationSettings'
import { folderColors, normalizeFolders, type DeskFolder, type FolderColor } from './folders'
import { QuickOpen } from './QuickOpen'
import { navigateHistory, workspaceHistory } from './workspace-history'
import { handleListNavigation } from './desktop-keys'
import { createAnalysisDocument, isAnalysisDocument } from './analysis-document'
import { AnalysisPreview } from './AnalysisPreview'
import { useLocal, type RecordNotes as Notes } from './local'
import { EntityMark, Profiles } from './library/Profiles'
import { Scrapbook } from './library/Readers'
import wordmark from '../assets/signal-desk-wordmark.png'
import lightWordmark from '../assets/signal-desk-wordmark-light.png'
import {
  copyText,
  closeDesktopWindow,
  desktop,
  macOS,
  openExternal,
  openDetail,
  openWorkspace,
  runResearch,
  type Brief,
} from './native'
import { exportBrief, signalBrief, type Format } from './export'
import { OverlayScrollbarsComponent, type OverlayScrollbarsComponentRef } from 'overlayscrollbars-react'
import { Menu, Modal, RowMenu, scrollbarOptions, type Action } from './ui'
import { TitleBar } from './TitleBar'
import { notify, type NoticeAction } from './notify'
import { WordmarkIntro } from './WordmarkIntro'

const params = new URLSearchParams(location.search)
const compact = params.has('tray')
const searchShortcut = macOS ? '⌘ K' : 'Ctrl K'
const recordDragType = 'application/x-signal-desk-record'
type Panel = 'settings' | 'analysis' | 'folder' | 'share' | 'help' | 'quick' | null
const domainIcons = [Radar, Activity, Globe2, Activity, Satellite, Satellite, Activity]
const formats: Format[] = ['PDF', 'Word', 'PowerPoint']
const isLibrary = (view: string) =>
  ['Competitors', 'Publishers', 'Highlights'].includes(view) || /^(competitor|publisher):/.test(view)
const fmtTime = (time: string) => {
  const [h, m] = time.split(':')
  return `${Number(h) % 12 || 12}:${m} ${Number(h) < 12 ? 'AM' : 'PM'}`
}
const errorText = (e: unknown) => (e instanceof Error ? e.message : String(e))
const Importance = ({ row }: { row: Signal }) => (
  <span className={`importance ${row.importance >= 85 ? 'high' : ''}`}>
    <Activity size={12} />
    {row.importance}%<span className="sr-only"> importance</span>
  </span>
)

export function App() {
  const source = useIntelligence()
  const [notes, setNotes] = useLocal<Notes>('signal.notes', {})
  const [storedFolders, setFolders] = useLocal<(string | DeskFolder)[]>('signal.folders', ['Market watch'])
  const folders = normalizeFolders(storedFolders)
  const [savedBrief, setSavedBrief] = useLocal<Brief | null>('signal.brief', null)
  const [providerSettings, setProviderSettings] = useLocal('signal.provider', { slack: '' })
  const [modelPreference, setModelPreference] = useLocal('signal.bifrost-model', '')
  const [token, setToken] = useState('')
  const [bifrostModels, setBifrostModels] = useState<string[]>([])
  const [bifrostStatus, setBifrostStatus] = useState('')
  const [checkingKey, setCheckingKey] = useState(false)
  const bifrostModel = bifrostModels.includes(modelPreference) ? modelPreference : bifrostModels[0]
  const aiEnabled = desktop && !!token.trim() && !!bifrostModel
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const records = catalog?.records ?? []
  const competitors = new Map(catalog?.competitors.map((company) => [company.id, company]))
  const recordMark = (row: Signal) => (
    <EntityMark
      entity={
        competitors.get(row.competitorId) ?? {
          id: row.competitorId,
          name: row.company,
          mark: row.mark,
          tone: row.tone,
        }
      }
    />
  )
  const [loading, setLoading] = useState(true)
  const [feedError, setFeedError] = useState('')
  const [connectionStatus, setConnectionStatus] = useState('')
  const [checkingConnection, setCheckingConnection] = useState(false)
  const [historyUnavailable, setHistoryUnavailable] = useState(false)
  const [lastView, rememberView] = useLocal('signal.workspace-view', 'All signals')
  const [navigation, navigate] = useReducer(navigateHistory, params.get('view') || lastView, workspaceHistory)
  const nav = navigation.current
  const [recent, setRecent] = useLocal<string[]>('signal.recent-records', [])
  const [quick, setQuick] = useState('All signals')
  const [order, setOrder] = useState<Order>('Latest first')
  const [query, setQuery] = useState('')
  const [selecting, setSelecting] = useState(false)
  const [selected, setSelected] = useState<string[]>([])
  const [panel, setPanel] = useState<Panel>(null)
  const [folderTarget, setFolderTarget] = useState<string | null>(null)
  const [folderName, setFolderName] = useState('')
  const [folderColor, setFolderColor] = useState<FolderColor>('Default')
  const [editedFolder, setEditedFolder] = useState<DeskFolder | null>(null)
  const [confirmFolderDelete, setConfirmFolderDelete] = useState(false)
  const [shareBrief, setShareBrief] = useState<Brief | null>(null)
  const [objective, setObjective] = useState('')
  const [audience, setAudience] = useState('Strategy leadership')
  const [mode, setMode] = useState('Strategic brief')
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState('')
  const [brief, setBrief] = useState<Brief | null>(null)
  const [railOpen, setRailOpen] = useState(false)
  const [draggedRecord, setDraggedRecord] = useState<string | null>(null)
  const [dropFolder, setDropFolder] = useState<string | null>(null)
  const firstInboxRow = useRef<HTMLButtonElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const pendingFind = useRef(false)
  const mainPane = useRef<OverlayScrollbarsComponentRef<'main'>>(null)
  const tell = (message: string) => {
    const showFile: NoticeAction | undefined =
      desktop && message.endsWith(' exported')
        ? {
            label: 'Show file',
            run: () => void invoke('reveal_last_export').catch(() => tell('Could not show the exported file.')),
          }
        : undefined
    notify(message, {
      action: showFile,
      tone: /^(Could not|Clipboard unavailable)/.test(message) ? 'error' : 'status',
    })
  }
  const changeNote = (id: string, fn: (previous: Notes[string]) => Notes[string]) =>
    setNotes((prev) => ({ ...prev, [id]: fn(prev[id] ?? {}) }))
  const reload = async () => {
    setLoading(true)
    setFeedError('')
    try {
      setCatalog(await source.loadCatalog())
    } catch (cause) {
      setFeedError(
        source.connection
          ? `API catalog unavailable. ${errorText(cause)}${catalog ? ' Showing the last loaded catalog for this session.' : ''}`
          : 'The intelligence catalog couldn’t load. Try refreshing.',
      )
    } finally {
      setLoading(false)
    }
  }
  const checkApi = async () => {
    if (!source.checkConnection || checkingConnection) return
    setCheckingConnection(true)
    setConnectionStatus('')
    try {
      const ready = await source.checkConnection()
      setConnectionStatus(
        ready.status === 'ready'
          ? `API ready${ready.mode ? ` (${ready.mode} mode)` : ''}.`
          : `API reported: ${ready.status}.`,
      )
    } catch (cause) {
      setConnectionStatus(`API not ready. ${errorText(cause)}`)
    } finally {
      setCheckingConnection(false)
    }
  }
  const checkBifrost = async () => {
    if (!desktop || !token.trim() || checkingKey) return
    setCheckingKey(true)
    setBifrostModels([])
    setBifrostStatus('')
    try {
      const models = await invoke<string[]>('bifrost_models', { token: token.trim() })
      setBifrostModels(models)
      setBifrostStatus(`Connected. ${models.length} models available for this key.`)
    } catch (cause) {
      setBifrostStatus(errorText(cause))
    } finally {
      setCheckingKey(false)
    }
  }
  useEffect(() => {
    const showHistoryWarning = () => setHistoryUnavailable(true)
    window.addEventListener('profile-history-unavailable', showHistoryWarning)
    void reload()
    return () => window.removeEventListener('profile-history-unavailable', showHistoryWarning)
  }, [])
  useEffect(() => {
    if (!compact || !desktop) return
    let active = true
    let stop: (() => void) | undefined
    void listen('inbox-focused', () => firstInboxRow.current?.focus())
      .then((fn) => {
        if (active) stop = fn
        else fn()
      })
      .catch(() => undefined)
    return () => {
      active = false
      stop?.()
    }
  }, [])
  useEffect(() => {
    if (compact && desktop && document.hasFocus()) firstInboxRow.current?.focus()
  }, [records.length])
  useEffect(() => {
    if (!desktop || compact) return
    let stop: undefined | (() => void)
    let cancelled = false
    void listen<string>('workspace-view', (event) => {
      navigate({ visit: event.payload })
      setSelecting(false)
      setSelected([])
      setQuick('All signals')
      setQuery('')
      setRailOpen(false)
    })
      .then((fn) => {
        if (cancelled) fn()
        else stop = fn
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])
  useEffect(() => {
    mainPane.current?.osInstance()?.elements().viewport.scrollTo(0, 0)
    if (!compact) {
      try {
        rememberView(nav)
      } catch {
        /* The workspace still works if storage is unavailable. */
      }
    }
    if (pendingFind.current && !isLibrary(nav)) {
      pendingFind.current = false
      search.current?.focus()
    }
  }, [nav])

  const rows = sortSignals(
    records.filter((row) => {
      const note = notes[row.id]
      const inNav =
        nav === 'All signals' ||
        (nav === 'Read later' && note?.saved) ||
        nav === row.category ||
        (nav.startsWith('folder:') && note?.folders?.includes(nav.slice(7)))
      return (
        inNav &&
        (quick !== 'High importance' || row.importance >= 85) &&
        (quick !== 'Unread' || !note?.read) &&
        `${row.title} ${row.company} ${row.publisher} ${row.summary} ${note?.tags?.join(' ') ?? ''}`
          .toLowerCase()
          .includes(query.trim().toLowerCase())
      )
    }),
    order,
  )
  const chosen = selecting ? records.filter((r) => selected.includes(r.id)) : []
  const toggle = (id: string) =>
    setSelected((old) => (old.includes(id) ? old.filter((key) => key !== id) : [...old, id]))
  const bookmark = (id: string) => {
    const wasSaved = !!notes[id]?.saved
    changeNote(id, (old) => ({ ...old, saved: !wasSaved }))
    notify(wasSaved ? 'Removed from Read later' : 'Saved to Read later', {
      action: {
        label: 'Undo',
        run: () => changeNote(id, (old) => ({ ...old, saved: wasSaved })),
      },
    })
  }
  const readRow = (id: string) => {
    changeNote(id, (old) => ({ ...old, read: true }))
    void openDetail('record', id)
      .then(() => setRecent((old) => [id, ...old.filter((key) => key !== id)].slice(0, 12)))
      .catch(() => tell('Could not open the record window.'))
  }
  const resetViewTools = () => {
    setSelecting(false)
    setSelected([])
    setQuick('All signals')
    setQuery('')
    setRailOpen(false)
  }
  const traverse = (direction: 'back' | 'forward') => {
    navigate(direction)
    resetViewTools()
  }
  const chooseNav = (name: string) => {
    navigate({ visit: name })
    resetViewTools()
  }
  const findSignals = () => {
    if (search.current) search.current.focus()
    else {
      pendingFind.current = true
      chooseNav('All signals')
    }
  }
  useEffect(() => {
    if (compact || !desktop) return
    let active = true
    let stop: (() => void) | undefined
    void listen<string>('desktop-action', (event) => {
      if (busy) return
      if (event.payload === 'settings') setPanel('settings')
      if (event.payload === 'find') {
        setPanel(null)
        requestAnimationFrame(findSignals)
      }
      if (event.payload === 'refresh') void reload()
      if (event.payload === 'quick' && catalog) setPanel('quick')
      if (event.payload === 'back' || event.payload === 'forward') {
        setPanel(null)
        traverse(event.payload)
      }
    })
      .then((unlisten) => {
        if (active) stop = unlisten
        else unlisten()
      })
      .catch(() => undefined)
    return () => {
      active = false
      stop?.()
    }
  }, [nav, source, busy, catalog])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing) return
      const primary = e.metaKey || e.ctrlKey
      const key = e.key.toLowerCase()
      if (compact) {
        if (desktop && key === 'escape') void invoke('hide_inbox')
        return
      }
      if (panel || (e.target instanceof Element && e.target.closest('[role="menu"]'))) return
      if (primary && key === 'o' && catalog) {
        e.preventDefault()
        setPanel('quick')
        return
      }
      if (primary && key === 'k') {
        e.preventDefault()
        findSignals()
        return
      }
      if (primary && key === 'w' && desktop) {
        e.preventDefault()
        void closeDesktopWindow().catch(() => undefined)
        return
      }
      if (
        e.target instanceof Element &&
        e.target.closest('input:not([type="checkbox"]), textarea, select, [contenteditable="true"]')
      )
        return
      if (
        (e.altKey && !primary && (key === 'arrowleft' || key === 'arrowright')) ||
        (primary && (key === '[' || key === ']'))
      ) {
        e.preventDefault()
        traverse(key === 'arrowleft' || key === '[' ? 'back' : 'forward')
        return
      }
      if (key === 'escape' && selecting) {
        e.preventDefault()
        setSelecting(false)
        setSelected([])
      }
      if (primary && key === 'a' && selecting) {
        e.preventDefault()
        setSelected((old) => [...new Set([...old, ...rows.map((row) => row.id)])])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  const save = (doc: Brief, format: Format) => {
    void exportBrief(doc, format)
      .then((saved) => {
        if (saved) {
          tell(`${format} exported`)
        }
      })
      .catch(() => tell(`Couldn’t export ${format}. Try a different location.`))
  }
  const share = (doc: Brief) => {
    setShareBrief(doc)
    setPanel('share')
  }
  const newFolder = (id: string | null) => {
    setFolderTarget(id)
    setEditedFolder(null)
    setConfirmFolderDelete(false)
    setFolderName('')
    setFolderColor('Default')
    setFormError('')
    setPanel('folder')
  }
  const editFolder = (folder: DeskFolder, deleting = false) => {
    setFolderTarget(null)
    setEditedFolder(folder)
    setFolderName(folder.name)
    setFolderColor(folder.color)
    setConfirmFolderDelete(deleting)
    setFormError('')
    setPanel('folder')
  }
  const deleteFolder = (folder: DeskFolder) => {
    try {
      // Remove memberships first so a retry never leaves a deleted folder's links behind.
      setNotes((previous) =>
        Object.fromEntries(
          Object.entries(previous).map(([id, note]) => [
            id,
            note.folders?.includes(folder.id)
              ? { ...note, folders: note.folders.filter((key) => key !== folder.id) }
              : note,
          ]),
        ),
      )
      setFolders((previous) => normalizeFolders(previous).filter((item) => item.id !== folder.id))
      navigate({ remove: `folder:${folder.id}` })
      if (nav === `folder:${folder.id}`) resetViewTools()
      setPanel(null)
      tell(`Deleted ${folder.name}`)
    } catch {
      setFormError('Could not delete the folder. Try again.')
    }
  }
  const setFolder = (id: string, folder: DeskFolder) => {
    const exists = notes[id]?.folders?.includes(folder.id)
    changeNote(id, (old) => ({
      ...old,
      folders: exists ? old.folders?.filter((f) => f !== folder.id) : [...(old.folders ?? []), folder.id],
    }))
    tell(exists ? `Removed from ${folder.name}` : `Added to ${folder.name}`)
  }
  // Dropping only adds: a drop never removes a story from a folder it is already in.
  const addToFolder = (id: string, folder: DeskFolder) => {
    if (notes[id]?.folders?.includes(folder.id)) {
      tell(`Already in ${folder.name}`)
      return
    }
    changeNote(id, (old) => ({ ...old, folders: [...(old.folders ?? []), folder.id] }))
    tell(`Added to ${folder.name}`)
  }
  const rowActions = (row: Signal): Action[] => [
    {
      label: `Competitor: ${row.company}`,
      icon: <Building2 size={15} />,
      run: () => chooseNav(`competitor:${row.competitorId}`),
    },
    {
      label: `Publisher: ${row.publisher}`,
      icon: <Newspaper size={15} />,
      run: () => chooseNav(`publisher:${row.publisherId}`),
    },
    {
      label: notes[row.id]?.saved ? 'Remove bookmark' : 'Save to Read later',
      icon: <Bookmark size={15} />,
      run: () => bookmark(row.id),
    },
    ...folders.map((folder) => ({
      label: `${notes[row.id]?.folders?.includes(folder.id) ? 'Remove from' : 'Add to'} ${folder.name}`,
      icon: <Folder size={15} />,
      run: () => setFolder(row.id, folder),
    })),
    { label: 'Create folder…', icon: <FolderPlus size={15} />, run: () => newFolder(row.id) },
    ...(aiEnabled
      ? [
          {
            label: 'Select for analysis',
            icon: <Sparkles size={15} />,
            run: () => {
              setSelecting(true)
              setSelected((old) => (old.includes(row.id) ? old : [...old, row.id]))
            },
          },
        ]
      : []),
    { label: 'Export PDF', icon: <Download size={15} />, run: () => save(signalBrief([row]), 'PDF') },
    { label: 'Share signal…', icon: <Share2 size={15} />, run: () => share(signalBrief([row])) },
  ]
  function startAnalysis(existing?: Brief | null) {
    if (!aiEnabled || (!existing && !chosen.length)) return
    setBrief(existing ?? null)
    setFormError('')
    setPanel('analysis')
  }
  const createBrief = async () => {
    if (!aiEnabled || !chosen.length || !objective.trim() || busy) return
    setFormError('')
    setBusy(true)
    try {
      const input = { records: chosen, objective: objective.trim(), audience, mode }
      const result = await runResearch(input, { model: bifrostModel, token: token.trim() })
      const document = createAnalysisDocument(result, input.records)
      setBrief(document)
      setSavedBrief(document)
    } catch (e) {
      setFormError(errorText(e))
    } finally {
      setBusy(false)
    }
  }
  const copy = async (text: string, confirmation = 'Copied to clipboard') => {
    try {
      await copyText(text)
      tell(confirmation)
      return true
    } catch {
      tell('Clipboard unavailable. Select and copy the text manually.')
      return false
    }
  }
  const sendShare = async (channel: 'Outlook' | 'Slack') => {
    if (!shareBrief) return
    const body = `${shareBrief.title}\n\n${shareBrief.text}`
    try {
      if (channel === 'Slack') {
        if (!(await copy(body, 'Copied. Paste into your Slack channel to share.'))) return
        const url = new URL(providerSettings.slack || 'https://app.slack.com/client')
        if (
          url.protocol !== 'https:' ||
          !(url.hostname === 'slack.com' || url.hostname.endsWith('.slack.com'))
        )
          throw new Error('Use an HTTPS slack.com workspace URL.')
        await openExternal(url.href)
      } else {
        const long = body.length > 1200
        if (long && !(await copy(body, 'Full text copied. Paste it into the Outlook draft.'))) return
        const url = new URL('https://outlook.office.com/mail/deeplink/compose')
        url.searchParams.set('subject', shareBrief.title)
        url.searchParams.set(
          'body',
          long ? 'Paste the prepared Signal Desk brief from your clipboard.' : body,
        )
        await openExternal(url.href)
      }
    } catch (e) {
      tell(errorText(e))
    }
  }

  if (compact)
    return (
      <section className="mini">
        <header>
          <div className="brand-lockup">
            <img className="wordmark-dark" src={wordmark} alt="Signal Desk" />
            <img className="wordmark-light" src={lightWordmark} alt="Signal Desk" />
            <span>Competitive inbox</span>
          </div>
          <button
            className="icon"
            title="Open workspace"
            aria-label="Open workspace"
            onClick={() => void openWorkspace()}
          >
            <SquareArrowOutUpRight size={16} />
          </button>
          <button
            className="icon"
            title="Close inbox"
            aria-label="Close inbox"
            onClick={() => void invoke('hide_inbox')}
          >
            <X size={15} />
          </button>
        </header>
        <div className="mini-heading">
          Latest signals
        </div>
        <OverlayScrollbarsComponent
          element="div"
          className="mini-list"
          options={scrollbarOptions}
          onKeyDown={handleListNavigation}
        >
          {loading && <p className="mini-empty">Loading signals…</p>}
          {feedError && (
            <>
              <p className="mini-empty" role="alert">
                {feedError}
              </p>
              <button className="button" onClick={() => void reload()}>
                Retry feed
              </button>
            </>
          )}
          {records.slice(0, 10).map((row, index) => (
            <button
              className="mini-row"
              data-list-row
              ref={index === 0 ? firstInboxRow : undefined}
              key={row.id}
              onClick={() => readRow(row.id)}
            >
              {recordMark(row)}
              <span className="mini-copy">
                <small>
                  {row.publisher} <span>{fmtTime(row.time)}</span>
                </small>
                <strong>{row.title}</strong>
              </span>
              <Importance row={row} />
            </button>
          ))}
        </OverlayScrollbarsComponent>
        <footer>
          <button className="button" onClick={() => void openWorkspace()}>
            More signals <ArrowRight size={15} />
          </button>
        </footer>
      </section>
    )

  const sidebarItem = (name: string, icon: React.ReactNode, count?: number, label = name) => {
    const active =
      nav === name ||
      (name === 'Competitors' && nav.startsWith('competitor:')) ||
      (name === 'Publishers' && nav.startsWith('publisher:'))
    return (
      <button
        key={name}
        title={label}
        aria-current={active ? 'page' : undefined}
        className={`nav-item ${active ? 'active' : ''}`}
        onClick={() => chooseNav(name)}
      >
        {icon}
        <span>{label}</span>
        {!!count && <small>{count}</small>}
      </button>
    )
  }
  const library = isLibrary(nav)
  const title = nav.startsWith('folder:')
    ? (folders.find((folder) => folder.id === nav.slice(7))?.name ?? 'Folder')
    : nav === 'All signals'
      ? 'Intelligence feed'
      : nav.startsWith('competitor:')
        ? (catalog?.competitors.find((c) => c.id === nav.slice(11))?.name ?? 'Competitor')
        : nav.startsWith('publisher:')
          ? (catalog?.publishers.find((p) => p.id === nav.slice(10))?.name ?? 'Publisher')
          : nav
  const exports = (doc: Brief): Action[] =>
    formats.map((format) => ({
      label: `Export ${format}`,
      icon: <Download size={14} />,
      run: () => save(doc, format),
    }))
  const closePanel = () => {
    if (!busy) setPanel(null)
  }
  return (
    <div className="shell">
      {desktop && <TitleBar />}
      <OverlayScrollbarsComponent
        element="aside"
        id="workspace-sidebar"
        className={`rail ${railOpen ? 'rail-open' : ''}`}
        options={scrollbarOptions}
      >
        <div className="brand" data-tauri-drag-region>
          <WordmarkIntro ready={!loading}>
            <div className="brand-lockup">
              <img className="wordmark-dark" src={wordmark} alt="Signal Desk" />
              <img className="wordmark-light" src={lightWordmark} alt="Signal Desk" />
              <span>HawkEye 360</span>
            </div>
          </WordmarkIntro>
        </div>
        <nav aria-label="Workspace navigation">
          <div className="nav-group">
            <div className="nav-label">Workspace</div>
            {sidebarItem('All signals', <Inbox />, records.length)}
            {sidebarItem('Read later', <Bookmark />, records.filter((r) => notes[r.id]?.saved).length)}
          </div>
          <div className="nav-group">
            <div className="nav-label">Library</div>
            {sidebarItem('Competitors', <Building2 />)}
            {sidebarItem('Publishers', <Newspaper />)}
            {sidebarItem('Highlights', <Quote />)}
          </div>
          <div className="nav-group">
            <div className="nav-label">Domains</div>
            {categories.map((category, i) => {
              const Icon = domainIcons[i]
              return sidebarItem(category, <Icon />)
            })}
          </div>
          <div className="nav-group">
            <div className="nav-label">
              Folders{' '}
              {draggedRecord && <span className="drop-hint">Drop to add</span>}
              <button
                className="icon"
                title="New folder"
                aria-label="New folder"
                onClick={() => newFolder(null)}
              >
                <Plus size={15} />
              </button>
            </div>
            {folders.map((folder) => (
              <RowMenu
                key={folder.id}
                actions={[
                  { label: 'Rename or Change Color…', run: () => editFolder(folder) },
                  { label: 'Delete Folder…', run: () => editFolder(folder, true) },
                ]}
              >
                <div
                  className={`folder-nav ${dropFolder === folder.id ? 'drop-target' : ''}`}
                  data-folder-color={folder.color}
                  onDragOver={(event) => {
                    if (!event.dataTransfer.types.includes(recordDragType)) return
                    event.preventDefault()
                    event.dataTransfer.dropEffect = 'copy'
                    setDropFolder(folder.id)
                  }}
                  onDragLeave={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null))
                      setDropFolder(null)
                  }}
                  onDrop={(event) => {
                    if (!event.dataTransfer.types.includes(recordDragType)) return
                    event.preventDefault()
                    addToFolder(event.dataTransfer.getData(recordDragType), folder)
                    setDropFolder(null)
                    setDraggedRecord(null)
                  }}
                >
                  {sidebarItem(
                    `folder:${folder.id}`,
                    <Folder className="folder-glyph" />,
                    records.filter((r) => notes[r.id]?.folders?.includes(folder.id)).length,
                    folder.name,
                  )}
                  <button
                    className="icon folder-options"
                    aria-label={`Edit folder ${folder.name}`}
                    title="Rename, change color or delete"
                    onClick={() => editFolder(folder)}
                  >
                    <Ellipsis size={15} />
                  </button>
                </div>
              </RowMenu>
            ))}
          </div>
        </nav>
        <div className="rail-bottom">
          <button className="nav-item" onClick={() => setPanel('settings')}>
            <Settings />
            <span>Settings</span>
          </button>
          <button className="nav-item" onClick={() => setPanel('help')}>
            <CircleHelp />
            <span>About Signal Desk</span>
          </button>
        </div>
      </OverlayScrollbarsComponent>
      <OverlayScrollbarsComponent
        element="main"
        ref={mainPane}
        className="workspace-main"
        options={scrollbarOptions}
      >
        <header className="topbar" data-tauri-drag-region>
          <div className="crumb" data-tauri-drag-region>
            <div className="history-controls">
              <button
                className="icon"
                title="Back"
                aria-label="Back"
                disabled={!navigation.back.length}
                onClick={() => traverse('back')}
              >
                <ArrowLeft size={15} />
              </button>
              <button
                className="icon"
                title="Forward"
                aria-label="Forward"
                disabled={!navigation.forward.length}
                onClick={() => traverse('forward')}
              >
                <ArrowRight size={15} />
              </button>
            </div>
            <button
              className="icon rail-toggle"
              title="Toggle sidebar"
              aria-label="Toggle sidebar"
              aria-expanded={railOpen}
              aria-controls="workspace-sidebar"
              onClick={() => setRailOpen(!railOpen)}
            >
              <PanelLeft size={16} />
            </button>
            <span>Workspace</span>
            <ChevronRight size={13} />
            <strong>{title}</strong>
          </div>
          <div className="top-actions">
            <button
              className="icon"
              title="Quick Open"
              aria-label="Quick Open"
              disabled={!catalog}
              onClick={() => setPanel('quick')}
            >
              <Search size={16} />
            </button>
            <button
              className="icon"
              title="Refresh signals"
              aria-label="Refresh signals"
              onClick={() => {
                void reload()
                tell('Refreshing the intelligence catalog')
              }}
            >
              <RefreshCw size={16} />
            </button>
            <button
              className="icon"
              title="Digest notifications"
              aria-label="Digest notifications"
              onClick={() => setPanel('settings')}
            >
              <Bell size={17} />
            </button>
          </div>
        </header>
        {library ? (
          nav === 'Highlights' ? (
            <Scrapbook />
          ) : catalog ? (
            <Profiles
              key={nav}
              catalog={catalog}
              view={nav}
              navigate={chooseNav}
              open={readRow}
              historyUnavailable={historyUnavailable}
            />
          ) : (
            <div className="content">
              <p role="status">{feedError || 'Loading profiles…'}</p>
              {feedError && (
                <button className="button" onClick={() => void reload()}>
                  Retry
                </button>
              )}
            </div>
          )
        ) : (
          <div className="content">
            <div className="page-title">
              <div>
                <h1>{title}</h1>
                <p>
                  {nav === 'All signals'
                    ? 'Competitive signals across the commercial space landscape.'
                    : 'Browse and organize the signals in this view.'}
                </p>
              </div>
            </div>
            <section id="signal-list" className="queue" aria-label="Signals">
              <div className="queue-controls">
                <div className="tabs" role="group" aria-label="Filter signals">
                  {['All signals', 'High importance', 'Unread'].map((tab) => (
                    <button
                      key={tab}
                      className={quick === tab ? 'current' : ''}
                      aria-pressed={quick === tab}
                      onClick={() => setQuick(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="tools">
                  <label className="search">
                    <Search size={15} />
                    <input
                      ref={search}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search signals…"
                      aria-label="Search signals"
                    />
                    {query ? (
                      <button className="icon" aria-label="Clear search" onClick={() => setQuery('')}>
                        <X size={13} />
                      </button>
                    ) : (
                      <kbd>{searchShortcut}</kbd>
                    )}
                  </label>
                  <Menu
                    trigger={
                      <button className="button compact-button" title="Filter signals">
                        <SlidersHorizontal size={15} />
                        <span>Filter</span>
                      </button>
                    }
                    actions={[
                      ...['All signals', 'High importance', 'Unread'].map((item) => ({
                        label: item,
                        run: () => setQuick(item),
                      })),
                      ...categories.map((item) => ({ label: item, run: () => chooseNav(item) })),
                    ]}
                  />
                  <Menu
                    trigger={
                      <button
                        className="button compact-button"
                        title="Order signals"
                        aria-label="Order signals"
                      >
                        <ArrowDownUp size={15} />
                      </button>
                    }
                    actions={(['Latest first', 'Highest importance', 'Company A–Z'] as Order[]).map(
                      (item) => ({
                        label: item,
                        icon: order === item ? <Check size={14} /> : undefined,
                        run: () => setOrder(item),
                      }),
                    )}
                  />
                  <Menu
                    trigger={
                      <button
                        className="button compact-button"
                        title="Export signals"
                        aria-label="Export signals"
                        disabled={!rows.length && !chosen.length}
                      >
                        <Download size={15} />
                        <span>Export</span>
                        <ChevronDown size={12} />
                      </button>
                    }
                    actions={exports(signalBrief(chosen.length ? chosen : rows))}
                  />
                </div>
              </div>
              {selecting && (
                <div className="selection">
                  <span>
                    <strong role="status">{chosen.length} selected</strong>{' '}
                    {!chosen.length && aiEnabled ? '/ Choose signals to analyze' : ''}
                  </span>
                  <button
                    className="button"
                    onClick={() => setSelected((old) => [...new Set([...old, ...rows.map((r) => r.id)])])}
                  >
                    Select visible
                  </button>
                  {aiEnabled && (
                    <button
                      className="button primary"
                      disabled={!chosen.length}
                      onClick={() => startAnalysis()}
                    >
                      <Sparkles size={15} /> Analyze selection
                    </button>
                  )}
                  <button
                    className="button"
                    disabled={!chosen.length}
                    onClick={() => share(signalBrief(chosen))}
                  >
                    <Share2 size={14} /> Share
                  </button>
                  {aiEnabled && savedBrief && (
                    <button className="button" onClick={() => startAnalysis(savedBrief)}>
                      Last brief
                    </button>
                  )}
                  <button
                    className="icon"
                    aria-label="Exit selection"
                    onClick={() => {
                      setSelecting(false)
                      setSelected([])
                    }}
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
              <div className="queue-label">
                <span>
                  {rows.length} {rows.length === 1 ? 'signal' : 'signals'}
                </span>
                <button
                  className="text-button"
                  onClick={() => {
                    if (selecting) setSelected([])
                    setSelecting(!selecting)
                  }}
                >
                  {selecting ? 'Hide selection' : 'Select'}
                </button>
              </div>
              {loading && !records.length && (
                <div className="empty" role="status">
                  Loading signals…
                </div>
              )}
              {feedError && (
                <div className="empty">
                  <p>{feedError}</p>
                  <button className="button" onClick={() => void reload()}>
                    Retry feed
                  </button>
                </div>
              )}
              {!rows.length && !loading && !feedError && (
                <div className="empty">
                  <Inbox size={24} />
                  <p>No matching signals.</p>
                  <button className="button" onClick={() => chooseNav('All signals')}>
                    Show all signals
                  </button>
                </div>
              )}
              <div className="signal-list" onKeyDown={handleListNavigation}>
                {rows.map((row) => (
                  <RowMenu key={row.id} actions={rowActions(row)}>
                    <article
                      className={`signal-row ${selected.includes(row.id) && selecting ? 'selected' : ''} ${draggedRecord === row.id ? 'dragging' : ''} ${notes[row.id]?.read ? '' : 'unread'}`}
                      draggable={!selecting}
                      onDragStart={(event) => {
                        event.dataTransfer.setData(recordDragType, row.id)
                        event.dataTransfer.effectAllowed = 'copy'
                        setDraggedRecord(row.id)
                      }}
                      onDragEnd={() => {
                        setDraggedRecord(null)
                        setDropFolder(null)
                      }}
                    >
                      {selecting && (
                        <input
                          className="select-box"
                          type="checkbox"
                          checked={selected.includes(row.id)}
                          onChange={() => toggle(row.id)}
                          aria-label={`Select ${row.title}`}
                        />
                      )}
                      <button
                        className="signal-main"
                        data-list-row
                        onClick={() => (selecting ? toggle(row.id) : readRow(row.id))}
                      >
                        {recordMark(row)}
                        <span className="signal-copy">
                          <span className="meta">
                            <strong>{row.publisher}</strong>
                            <span className="meta-separator" />
                            <span>{row.company}</span>
                            <span className="category">{row.category}</span>
                          </span>
                          <span className="signal-title">{row.title}</span>
                          <span className="summary">{row.summary}</span>
                        </span>
                      </button>
                      <div className="score">
                        <Importance row={row} />
                        <time>{fmtTime(row.time)}</time>
                      </div>
                      <div className="row-actions">
                        <button
                          className={`icon ${notes[row.id]?.saved ? 'bookmarked' : ''}`}
                          title={notes[row.id]?.saved ? 'Remove bookmark' : 'Save to Read later'}
                          aria-label={`Bookmark ${row.title}`}
                          aria-pressed={!!notes[row.id]?.saved}
                          onClick={() => bookmark(row.id)}
                        >
                          <Bookmark size={16} />
                        </button>
                        <Menu
                          trigger={
                            <button className="icon" aria-label={`Actions for ${row.title}`}>
                              <Ellipsis size={17} />
                            </button>
                          }
                          actions={rowActions(row)}
                        />
                      </div>
                    </article>
                  </RowMenu>
                ))}
              </div>
            </section>
            <footer className="workspace-footer">
              <span>Intelligence catalog</span>
              <span>Digests at 8:00 AM, 11:00 AM and 4:00 PM local time</span>
            </footer>
          </div>
        )}
      </OverlayScrollbarsComponent>
      {panel === 'folder' && (
        <Modal
          title={confirmFolderDelete ? 'Delete folder?' : editedFolder ? 'Edit folder' : 'New folder'}
          subtitle={
            confirmFolderDelete
              ? `“${editedFolder?.name}” will be removed. Its signals will remain in the library.`
              : 'Keep related signals together.'
          }
          close={closePanel}
        >
          {confirmFolderDelete && editedFolder ? (
            <>
              {formError && (
                <p role="alert" className="error">
                  {formError}
                </p>
              )}
              <div className="dialog-actions">
                <button className="button" onClick={() => setConfirmFolderDelete(false)}>
                  Cancel
                </button>
                <button className="button error" onClick={() => deleteFolder(editedFolder)}>
                  Delete folder
                </button>
              </div>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const name = folderName.trim()
                if (
                  !name ||
                  folders.some(
                    (f) => f.id !== editedFolder?.id && f.name.toLowerCase() === name.toLowerCase(),
                  )
                ) {
                  setFormError('Enter a unique folder name.')
                  return
                }
                const folder: DeskFolder = {
                  id: editedFolder?.id ?? crypto.randomUUID(),
                  name,
                  color: folderColor,
                }
                try {
                  setFolders((previous) =>
                    editedFolder
                      ? normalizeFolders(previous).map((f) => (f.id === folder.id ? folder : f))
                      : [...normalizeFolders(previous), folder],
                  )
                  if (folderTarget) setFolder(folderTarget, folder)
                  else if (!editedFolder) chooseNav(`folder:${folder.id}`)
                  setPanel(null)
                } catch {
                  setFormError('Could not save the folder. Try again.')
                }
              }}
            >
              <label>
                Folder name
                <input
                  autoFocus
                  maxLength={48}
                  value={folderName}
                  onChange={(e) => setFolderName(e.target.value)}
                />
              </label>
              <label>
                Folder color
                <select value={folderColor} onChange={(e) => setFolderColor(e.target.value as FolderColor)}>
                  {folderColors.map((color) => (
                    <option key={color}>{color}</option>
                  ))}
                </select>
              </label>
              {formError && (
                <p role="alert" className="error">
                  {formError}
                </p>
              )}
              <div className="dialog-actions">
                {editedFolder && (
                  <button
                    className="button error"
                    type="button"
                    onClick={() => {
                      setFormError('')
                      setConfirmFolderDelete(true)
                    }}
                  >
                    Delete folder…
                  </button>
                )}
                <button className="button primary">{editedFolder ? 'Save changes' : 'Create folder'}</button>
              </div>
            </form>
          )}
        </Modal>
      )}
      {panel === 'settings' && (
        <Modal title="Settings" subtitle="Local workspace preferences and connections." close={closePanel}>
          <h3>Intelligence source</h3>
          {source.connection ? (
            <>
              <p className="dialog-description" style={{ overflowWrap: 'anywhere' }}>
                {source.connection.origin}
              </p>
              <button className="button" disabled={checkingConnection} onClick={() => void checkApi()}>
                {checkingConnection ? 'Checking…' : 'Test API connection'}
              </button>
              {connectionStatus && (
                <p className="dialog-description" role="status">
                  {connectionStatus}
                </p>
              )}
            </>
          ) : (
            <p className="dialog-description">No intelligence API connection is configured.</p>
          )}
          <NotificationSettings />
          {desktop && <LaunchAtLogin />}
          <h3>BiFrost</h3>
          <p className="dialog-description">
            https://bifrost.shared.he2pi.com/ · Company network or VPN required. The key is kept in memory
            until Signal Desk quits.
          </p>
          <label>
            BiFrost API key
            <input
              type="password"
              autoComplete="off"
              disabled={!desktop || checkingKey}
              value={token}
              onChange={(e) => {
                setToken(e.target.value)
                setBifrostModels([])
                setBifrostStatus('')
              }}
            />
          </label>
          <div className="article-links">
            <button
              className="button"
              disabled={!desktop || checkingKey || !token.trim()}
              onClick={() => void checkBifrost()}
            >
              {checkingKey ? 'Connecting…' : 'Connect to BiFrost'}
            </button>
            {token && (
              <button
                className="button"
                disabled={checkingKey}
                onClick={() => {
                  setToken('')
                  setBifrostModels([])
                  setBifrostStatus('Key removed. Analysis is hidden.')
                }}
              >
                Clear key
              </button>
            )}
          </div>
          {bifrostStatus && (
            <p className="dialog-description" role="status">
              {bifrostStatus}
            </p>
          )}
          {aiEnabled && (
            <label>
              Analysis model
              <select value={bifrostModel} onChange={(e) => setModelPreference(e.target.value)}>
                {bifrostModels.map((model) => (
                  <option key={model}>{model}</option>
                ))}
              </select>
            </label>
          )}
          <h3>Sharing</h3>
          <label>
            Slack workspace URL
            <input
              type="url"
              placeholder="https://your-workspace.slack.com"
              value={providerSettings.slack}
              onChange={(e) => setProviderSettings({ ...providerSettings, slack: e.target.value })}
            />
          </label>
          <div className="dialog-actions">
            <button className="button primary" onClick={closePanel}>
              Done
            </button>
          </div>
        </Modal>
      )}
      {panel === 'quick' && catalog && (
        <QuickOpen
          catalog={catalog}
          recent={recent}
          close={closePanel}
          open={(item) => {
            setPanel(null)
            if (item.kind === 'Record') readRow(item.id)
            else chooseNav(`${item.kind.toLowerCase()}:${item.id}`)
          }}
        />
      )}
      {panel === 'help' && (
        <Modal
          title="About Signal Desk"
          subtitle="Competitive intelligence workspace for HawkEye 360."
          close={closePanel}
        >
          <p className="detail-summary">
            Records are attributed to their publishers and link to source material where available. Verify an
            announcement at its source before citing it.
          </p>
          <p className="detail-summary">
            Search titles, summaries, publishers, companies and your tags with Ctrl+K or ⌘K.
          </p>
          {!desktop && (
            <a className="button" href="/?tray=1">
              Preview tray inbox <ExternalLink size={14} />
            </a>
          )}
        </Modal>
      )}
      {aiEnabled && panel === 'analysis' && (
        <Modal
          title={brief?.title ?? 'Build an analysis'}
          subtitle={
            brief
              ? 'Review the draft before exporting or sharing.'
              : `${chosen.length} evidence records selected`
          }
          close={closePanel}
        >
          {brief ? (
            <>
              {isAnalysisDocument(brief) ? (
                <AnalysisPreview document={brief} />
              ) : (
                <pre className="brief-text">{brief.text}</pre>
              )}
              <div className="dialog-actions">
                <button className="button" onClick={() => share(brief)}>
                  <Share2 size={15} /> Share
                </button>
                {isAnalysisDocument(brief) && (
                  <button className="button" onClick={() => save(brief, 'Markdown')}>
                    <Download size={15} /> Markdown
                  </button>
                )}
                <button className="button primary" onClick={() => save(brief, 'PDF')}>
                  <Download size={15} /> Export PDF
                </button>
              </div>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                void createBrief()
              }}
            >
              <label>
                What decision should this inform?
                <textarea
                  required
                  rows={4}
                  maxLength={3000}
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  placeholder="Compare commercial positioning and identify questions for our next customer discovery session."
                />
              </label>
              <label>
                Audience
                <select value={audience} onChange={(e) => setAudience(e.target.value)}>
                  {[
                    'Strategy leadership',
                    'Business development',
                    'Executive team',
                    'Product and partnerships',
                  ].map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <label>
                Framing
                <select value={mode} onChange={(e) => setMode(e.target.value)}>
                  {['Strategic brief', 'Summarize', 'Explain'].map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <p className="dialog-description">
                OpenCode will send the selected records and your objective to BiFrost using {bifrostModel}.
              </p>
              {formError && (
                <p className="error" role="alert">
                  {formError}
                </p>
              )}
              <div className="dialog-actions">
                <button className="button primary" disabled={busy || !objective.trim() || !chosen.length}>
                  <Sparkles size={15} />
                  {busy ? 'Building brief…' : 'Run analysis'}
                </button>
              </div>
            </form>
          )}
        </Modal>
      )}
      {panel === 'share' && shareBrief && (
        <Modal
          title="Share"
          subtitle="Review your content before sending it from your workspace."
          close={closePanel}
        >
          <pre className="brief-text">
            {shareBrief.title}
            {'\n\n'}
            {shareBrief.text}
          </pre>
          <div className="dialog-actions share-actions">
            <button className="button" onClick={() => void copy(`${shareBrief.title}\n\n${shareBrief.text}`)}>
              <Clipboard size={15} /> Copy text
            </button>
            <button className="button" onClick={() => void sendShare('Slack')}>
              <Share2 size={15} /> Open Slack
            </button>
            <button className="button primary" onClick={() => void sendShare('Outlook')}>
              <Mail size={15} /> Outlook draft
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
function LaunchAtLogin() {
  const [enabled, setEnabled] = useState(false)
  const [pending, setPending] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    void import('@tauri-apps/plugin-autostart')
      .then((p) => p.isEnabled())
      .then(setEnabled)
      .catch(() => setError('Launch at login is unavailable.'))
      .finally(() => setPending(false))
  }, [])
  const change = async (next: boolean) => {
    setPending(true)
    setError('')
    try {
      const plugin = await import('@tauri-apps/plugin-autostart')
      await (next ? plugin.enable() : plugin.disable())
      setEnabled(await plugin.isEnabled())
    } catch {
      setError('Couldn’t update launch at login. Check system settings.')
    } finally {
      setPending(false)
    }
  }
  return (
    <>
      <label className="check-label">
        <input
          type="checkbox"
          checked={enabled}
          disabled={pending}
          onChange={(e) => void change(e.target.checked)}
        />{' '}
        Launch at sign-in
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </>
  )
}
