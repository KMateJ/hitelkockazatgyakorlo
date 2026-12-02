import { useEffect, useRef, type ReactNode } from 'react'
import { Icon } from './Icon'

export interface ConfirmRequest {
  title: string
  body: ReactNode
  confirmLabel: string
  onConfirm: () => void
}

/** Modális megerősítő ablak (natív <dialog>: fókuszkezelés, Esc = mégse). */
export function ConfirmDialog({ request, onClose }: { request: ConfirmRequest | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (request && !d.open) d.showModal()
    if (!request && d.open) d.close()
  }, [request])

  return (
    <dialog
      ref={ref}
      className="dialog"
      onClose={onClose}
      onClick={(e) => {
        // a háttérre kattintás bezárja
        if (e.target === ref.current) onClose()
      }}
    >
      {request && (
        <div className="dialog-inner">
          <div className="dialog-icon" aria-hidden>
            <Icon name="trash" size={20} />
          </div>
          <h2 className="dialog-title">{request.title}</h2>
          <div className="dialog-body">{request.body}</div>
          <p className="dialog-warn">Ez nem vonható vissza.</p>
          <div className="dialog-actions">
            <button type="button" className="btn" onClick={onClose} autoFocus>
              Mégse
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                request.onConfirm()
                onClose()
              }}
            >
              {request.confirmLabel}
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
