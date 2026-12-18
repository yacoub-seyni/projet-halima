import { useLayoutEffect, useRef } from 'react'
import { X } from 'lucide-react'

export function Dialog({ titleId, closeLabel, onDismiss, children, className, onKeyDown }) {
  const ref = useRef(null)
  // Close before React detaches the node so the browser restores focus.
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} className={className} aria-labelledby={titleId} onKeyDown={onKeyDown}
      onCancel={onDismiss} onClick={event => {
        if (event.target === ref.current) onDismiss()
      }}>
      <div className="dialog-inner">
        <button className="icon-button close" onClick={onDismiss} aria-label={closeLabel}><X /></button>
        {children}
      </div>
    </dialog>
  )
}
