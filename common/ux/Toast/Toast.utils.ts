import { isEmpty, isArray, isObject, Objects, Server } from '@common-utils'
import type { Optional } from '@common-utils'
import type { ToastVariant } from './Toast.types'
import type { PillColor } from '../Pill'

/**
 * Draws a toast's status pill text from the answer's status line.
 *
 * @param status - the answer's status, e.g. `500 Internal Server Error`.
 * @returns the pill text, e.g. `500 - Internal Server Error`; a status with no separate text is returned as it is.
 */
const toStatusLabel = (status: string): string => {
    const [code, ...text] = status.split(' ')

    return Number.isNaN(Number(code)) || isEmpty(text) ? status : `${code} - ${text.join(' ')}`
}

/**
 * The colour a status pill wears for its code: severity, not blame — 2xx success, 3xx accent,
 * 4xx warning with 403, 405 and 416–418 in error, 5xx error.
 *
 * @param status - the answer's status, e.g. `404 Not Found`.
 * @returns the pill colour, `gray` where no code came back.
 */
const toStatusColor = (status: string): PillColor => {
    const { HttpStatus } = Server
    const code = Number(status.split(' ')[0])

    if (Number.isNaN(code)) return 'gray'
    if (code >= HttpStatus.OK && code < HttpStatus.MULTIPLE_CHOICES) return 'success'
    if (code >= HttpStatus.MULTIPLE_CHOICES && code < HttpStatus.BAD_REQUEST) return 'accent'
    if (
        code === HttpStatus.FORBIDDEN ||
        code === HttpStatus.METHOD_NOT_ALLOWED ||
        (code >= HttpStatus.RANGE_NOT_SATISFIABLE && code <= HttpStatus.IM_A_TEAPOT) ||
        code >= HttpStatus.INTERNAL_SERVER_ERROR
    )
        return 'error'

    return 'warning'
}

/**
 * The toast variant a status maps to, so the icon, the bar and the countdown carry the same
 * colour as the status pill.
 *
 * @param status - the answer's status, e.g. `400 Bad Request`.
 * @returns the variant, or undefined where the status has no code to read a tone from.
 */
const toStatusVariant = (status: string): Optional<ToastVariant> => {
    const color = toStatusColor(status)

    if (color === 'success') return 'success'
    if (color === 'accent') return 'info'
    if (color === 'warning') return 'warning'
    if (color === 'error') return 'error'

    return undefined
}

/**
 * What the detail is drawn as: JSON when it parses to an object or an array, plain text otherwise
 * — text wraps, JSON keeps its lines.
 *
 * @param detail - the toast's detail, as it came.
 * @returns `json` or `text`.
 */
const toDetailLanguage = (detail: string): 'json' | 'text' => {
    const parsed = Objects.tryParse<unknown>(detail)

    return isArray(parsed) || isObject(parsed) ? 'json' : 'text'
}

export const ToastUtils = { toStatusLabel, toStatusColor, toStatusVariant, toDetailLanguage }
