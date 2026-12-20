import { Children } from 'react'
import { MdDeleteOutline } from 'react-icons/md'
import { ToastConstants } from './Toast.constants'
import type { ToastStackProps } from './Toast.types'
import './ToastStack.styles.css'

/**
 * Where the raised messages sit: one column above every other layer.
 *
 * @param props - the toasts to draw, and the handler that clears them all.
 * @example
 * <ToastStack onDismissAll={dismissAll}>
 *     <Toast message="Failed to load settings" />
 * </ToastStack>
 */
export const ToastStack = ({ children, onDismissAll }: ToastStackProps) => {
    const count = Children.count(children)

    return (
        <div className="ToastStack">
            {onDismissAll && (
                <button
                    type="button"
                    className="ToastStack__clear"
                    aria-label={ToastConstants.labels.clearAll}
                    onClick={onDismissAll}
                >
                    <MdDeleteOutline />
                    <span className="ToastStack__count">{count}</span>
                </button>
            )}
            {children}
        </div>
    )
}
