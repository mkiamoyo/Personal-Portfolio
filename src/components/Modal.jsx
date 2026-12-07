import { createPortal } from 'react-dom'

function Modal({ isOpen, onClose, projectTitle, children }) {
  if (!isOpen) return null

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <h2>{projectTitle}</h2>
        {children}
      </div>
    </div>,
    document.body
  )
}

export default Modal