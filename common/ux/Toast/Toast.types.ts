import type { ReactNode } from 'react'
import type { VoidFunction } from '@common-utils/Generics'

/** How a toast reads. */
export type ToastVariant = 'error' | 'warning' | 'info' | 'success'

/** One transient message, shown over the page rather than inside it. */
export type ToastProps = {
    /** The line the reader sees first, above the message. */
    title: string
    message: string
    variant?: ToastVariant
    /** What kind of failure this is, carried in a pill when no status came back. */
    kind?: string
    /** The answer behind the failure - `500 Internal Server Error` - drawn as one `500 - Internal Server Error` pill. */
    status?: string
    /** The answer itself, shown only while the toast is open. */
    detail?: string
    /** How long it stays, in milliseconds; omitted means it waits to be closed. */
    dismissAfterMs?: number
    /** Whether the detail is shown; the button that flips it comes through `actions`. */
    isExpanded?: boolean
    /** Holds the countdown while the reader is on the toast. */
    onPause?: VoidFunction
    onResume?: VoidFunction
    /** Buttons the toast carries, drawn under the message. */
    actions?: ReactNode
    /** Clears the toast. */
    onDismiss?: VoidFunction
}

/** Where the raised messages sit, and the toasts drawn in it. */
export type ToastStackProps = {
    children: ReactNode
    /** Clears every toast at once; given while there is more than one to clear. */
    onDismissAll?: VoidFunction
}
