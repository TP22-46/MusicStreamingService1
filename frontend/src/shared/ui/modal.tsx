import type { ReactNode } from 'react'

import './modal.css'

interface ModalProps {
    title: string
    onClose: () => void
    children: ReactNode
}

export function Modal({ title, onClose, children }: ModalProps) {
    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={(event) => event.stopPropagation()}>
                <div className="modal__header">
                    <h2 className="modal__title">{title}</h2>
                    <button className="modal__close" onClick={onClose} aria-label="Закрыть">
                        ×
                    </button>
                </div>
                {children}
            </div>
        </div>
    )
}