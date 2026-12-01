import {
  cloneElement,
  isValidElement,
  useState,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { Menu as SystemMenu } from '@tauri-apps/api/menu'
import { LogicalPosition } from '@tauri-apps/api/dpi'
import { desktop } from './native'
import * as Dropdown from '@radix-ui/react-dropdown-menu'
import * as Context from '@radix-ui/react-context-menu'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import type { PartialOptions } from 'overlayscrollbars'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-react'

export type Action = { label: string; run: () => void; icon?: ReactNode; disabled?: boolean }
export const scrollbarOptions: PartialOptions = {
  scrollbars: { theme: 'os-theme-dark', autoHide: 'leave', autoHideDelay: 600, clickScroll: true },
}
let lastSystemMenu: SystemMenu | undefined
let presentingMenu = false
async function nativePopup(actions: Action[], x: number, y: number) {
  if (presentingMenu) return
  presentingMenu = true
  try {
    await lastSystemMenu?.close().catch(() => undefined)
    const menu = await SystemMenu.new({
      items: actions
        .slice(0, 80)
        .map((action) => ({ text: action.label, enabled: !action.disabled, action: action.run })),
    })
    lastSystemMenu = menu
    await menu.popup(new LogicalPosition(x, y))
  } finally {
    presentingMenu = false
  }
}
export function Menu({ trigger, actions }: { trigger: ReactNode; actions: Action[] }) {
  return (
    <Dropdown.Root>
      <Dropdown.Trigger asChild>{trigger}</Dropdown.Trigger>
      <Dropdown.Portal>
        <Dropdown.Content className="menu" align="end" sideOffset={6}>
          {actions.map((a) => (
            <Dropdown.Item key={a.label} className="menu-item" disabled={a.disabled} onSelect={a.run}>
              {a.icon}
              {a.label}
            </Dropdown.Item>
          ))}
        </Dropdown.Content>
      </Dropdown.Portal>
    </Dropdown.Root>
  )
}
export function RowMenu({ children, actions }: { children: ReactNode; actions: Action[] }) {
  const [fallback, setFallback] = useState(false)
  if (desktop && !fallback && isValidElement(children)) {
    return cloneElement(
      children as ReactElement<{
        onContextMenu?: (event: MouseEvent) => void
        onKeyDown?: (event: React.KeyboardEvent) => void
      }>,
      {
        onContextMenu: (event) => {
          if (!actions.length) return
          event.preventDefault()
          const box = event.currentTarget.getBoundingClientRect()
          void nativePopup(actions, event.clientX || box.left + 20, event.clientY || box.top + 20).catch(() =>
            setFallback(true),
          )
        },
        onKeyDown: (event) => {
          if (!actions.length) return
          if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return
          event.preventDefault()
          const box = (event.target as HTMLElement).getBoundingClientRect()
          void nativePopup(actions, box.left + 10, box.bottom).catch(() => setFallback(true))
        },
      },
    )
  }
  return (
    <Context.Root>
      <Context.Trigger asChild disabled={!actions.length}>
        {children}
      </Context.Trigger>
      <Context.Portal>
        <Context.Content className="menu">
          {actions.map((a) => (
            <Context.Item key={a.label} className="menu-item" disabled={a.disabled} onSelect={a.run}>
              {a.icon}
              {a.label}
            </Context.Item>
          ))}
        </Context.Content>
      </Context.Portal>
    </Context.Root>
  )
}
export function Modal({
  title,
  subtitle,
  children,
  close,
}: {
  title: string
  subtitle: string
  children: ReactNode
  close: () => void
}) {
  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) close()
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content className="dialog">
          <div className="dialog-head">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Description className="dialog-description">{subtitle}</Dialog.Description>
          </div>
          <Dialog.Close asChild>
            <button className="icon dialog-close" aria-label="Close dialog">
              <X size={17} />
            </button>
          </Dialog.Close>
          <OverlayScrollbarsComponent className="dialog-body" options={scrollbarOptions}>
            {children}
          </OverlayScrollbarsComponent>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
