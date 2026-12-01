import { toast } from 'sonner'
import { X } from 'lucide-react'

export type NoticeAction = { label: string; run: () => void }
type NoticeOptions = { action?: NoticeAction; tone?: 'status' | 'error' }

// Errors stay until dismissed; status notices clear themselves after a short delay.
export function notify(message: string, { action, tone = 'status' }: NoticeOptions = {}) {
  toast.custom(
    (id) => (
      <div
        className={`notice ${tone === 'error' ? 'notice-error' : ''}`}
        role={tone === 'error' ? 'alert' : 'status'}
      >
        <span className="notice-text">{message}</span>
        {action && (
          <button
            className="button"
            onClick={() => {
              action.run()
              toast.dismiss(id)
            }}
          >
            {action.label}
          </button>
        )}
        <button className="icon" aria-label="Dismiss notice" onClick={() => toast.dismiss(id)}>
          <X size={13} />
        </button>
      </div>
    ),
    { duration: tone === 'error' ? Infinity : 3500 },
  )
}
