import React from 'react'

export default function Modal({ open, title, message, type = 'info', onClose, onConfirm }) {
  if (!open) return null

  const isConfirm = type === 'confirm'

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className={`modal ${type}`}>
        {title && (
          <div className="modal-header">
            <h3 id="modal-title">{title}</h3>
          </div>
        )}
        <div className="modal-body">
          {typeof message === 'string' ? <p>{message}</p> : message}
        </div>
        <div className="modal-actions">
          {isConfirm ? (
            <>
              <button className="btn btn-secondary" onClick={onClose} autoFocus>
                No
              </button>
              <button className="btn btn-primary" onClick={onConfirm}>
                Yes
              </button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={onClose} autoFocus>
              OK
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
