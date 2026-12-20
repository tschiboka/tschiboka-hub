import { IoAlertCircle, IoCheckmarkCircle, IoInformationCircle, IoWarning } from 'react-icons/io5'
import type { IconType } from 'react-icons'
import type { ToastVariant } from './Toast.types'
import type { PillColor } from '../Pill'

/**
 * The face each variant wears, and the words its own controls use.
 *
 * Typed rather than `as const`: a union of four component types is the shape the checker cannot
 * resolve, and one `IconType` is what both the icon and its caller expect.
 */
export const ToastConstants: {
    variants: Record<ToastVariant, { Icon: IconType }>
    /** The colour every kind pill wears: a category, not a verdict. */
    kindPill: PillColor
    iconSize: number
    copyFeedbackMs: number
    labels: {
        dismiss: string
        copy: string
        copied: string
        expand: string
        collapse: string
        paused: string
        esc: string
        clearAll: string
        countdown: (seconds: number) => string
    }
} = {
    variants: {
        error: { Icon: IoAlertCircle },
        warning: { Icon: IoWarning },
        info: { Icon: IoInformationCircle },
        success: { Icon: IoCheckmarkCircle },
    },
    kindPill: 'gray',
    iconSize: 22,
    copyFeedbackMs: 2000,
    labels: {
        dismiss: 'Dismiss',
        copy: 'Copy details',
        copied: 'Copied',
        expand: 'Show more',
        collapse: 'Show less',
        countdown: (seconds: number) => `${seconds}s left`,
        paused: 'Paused',
        esc: 'Esc',
        clearAll: 'Clear all',
    },
}
