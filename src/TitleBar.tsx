import { useEffect, useState } from 'react'
import { getCurrentWindow } from '@tauri-apps/api/window'
import { Copy, Minus, Radar, Square, X } from 'lucide-react'

export function TitleBar() {
  const [appWindow] = useState(getCurrentWindow)
  const [maximized, setMaximized] = useState(false)
  useEffect(() => {
    const sync = () => void appWindow.isMaximized().then(setMaximized)
    sync()
    let stop: undefined | (() => void)
    let cancelled = false
    void appWindow.onResized(sync).then((fn) => {
      if (cancelled) fn()
      else stop = fn
    })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [appWindow])
  useEffect(() => {
    let stop: undefined | (() => void)
    let cancelled = false
    void appWindow
      .onFocusChanged(({ payload: focused }) => {
        document.documentElement.dataset.focus = focused ? 'active' : 'inactive'
      })
      .then((fn) => {
        if (cancelled) fn()
        else stop = fn
      })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [appWindow])
  return (
    <header className="titlebar" data-tauri-drag-region>
      <span className="titlebar-brand">
        <Radar size={14} />
        Signal Desk
      </span>
      <div className="window-controls">
        <button className="window-control" aria-label="Minimize" onClick={() => void appWindow.minimize()}>
          <Minus size={15} />
        </button>
        <button
          className="window-control"
          aria-label={maximized ? 'Restore' : 'Maximize'}
          onClick={() => void appWindow.toggleMaximize()}
        >
          {maximized ? <Copy size={12} /> : <Square size={12} />}
        </button>
        <button className="window-control close" aria-label="Close" onClick={() => void appWindow.close()}>
          <X size={15} />
        </button>
      </div>
    </header>
  )
}
