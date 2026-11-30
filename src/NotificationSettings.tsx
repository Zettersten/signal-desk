import { useEffect, useState } from 'react'
import { invoke } from '@tauri-apps/api/core'
import { Bell, ExternalLink } from 'lucide-react'
import { desktop } from './native'

export function NotificationSettings() {
  const [enabled, setEnabled] = useState<boolean>()
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (desktop)
      void invoke<boolean>('digest_preference')
        .then(setEnabled)
        .catch(() => setStatus('Could not read digest preferences.'))
  }, [])
  const change = async (next: boolean) => {
    setBusy(true)
    try {
      setEnabled(await invoke<boolean>('digest_preference', { enabled: next }))
      setStatus(next ? 'Scheduled digests enabled.' : 'Scheduled digests paused.')
    } catch {
      setStatus('Could not save digest preferences.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <section aria-label="Desktop notifications">
      <h3>Desktop notifications</h3>
      <p className="dialog-description">
        Digests run at 8:00 AM, 11:00 AM, and 4:00 PM local time while Signal Desk is running.
      </p>
      {desktop ? (
        <>
          <label className="check-label">
            <input
              type="checkbox"
              checked={enabled ?? false}
              disabled={busy || enabled === undefined}
              onChange={(e) => void change(e.target.checked)}
            />{' '}
            Scheduled digest notifications
          </label>
          <p className="dialog-description">
            Allow Signal Desk in your operating system’s notification settings. If the test is silent, check
            Notification Center and Focus or Do Not Disturb. Use an installed build to test delivery under the
            Signal Desk name.
          </p>
          <div className="article-links">
            <button
              className="button"
              onClick={() =>
                void invoke('test_notification')
                  .then(() =>
                    setStatus('Test sent to the operating system. Look for the Signal Desk notification.'),
                  )
                  .catch(() => setStatus('Could not send the test notification.'))
              }
            >
              <Bell size={15} /> Send test notification
            </button>
            {!navigator.platform.includes('Linux') && (
              <button
                className="button"
                onClick={() =>
                  void invoke('open_notification_settings').catch(() =>
                    setStatus('Open Notifications in System Settings manually.'),
                  )
                }
              >
                <ExternalLink size={15} /> Open system settings
              </button>
            )}
          </div>
        </>
      ) : (
        <p className="dialog-description">Open the desktop app to configure and test OS notifications.</p>
      )}
      {status && (
        <p className="dialog-description" role="status">
          {status}
        </p>
      )}
    </section>
  )
}
