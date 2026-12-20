import { Server } from '@common-utils'
import {
    isNonEmpty,
    hasProperty,
    isArray,
    isDefined,
    isObject,
    isString,
} from '@common-utils/Predicate'
import { NotificationConstants } from './Notification.constants'
import type { Dictionary, Optional } from '@common-utils'
import type { ApiFailureEvent } from '@common-utils/Query'
import type { NotificationDraft } from './NotificationContext.types'

/**
 * The validator errors the answer carried, one `path: message` line each.
 *
 * @param data - the answer's data object, where it carried one.
 * @returns one line per validator error.
 */
const getErrorLines = (data?: Dictionary): string[] => {
    if (!isDefined(data) || !isArray(data.errors)) return []

    return data.errors
        .filter(isObject)
        .map((error) => {
            const path = hasProperty(error, 'path') && isString(error.path) ? error.path : ''
            const message =
                hasProperty(error, 'message') && isString(error.message) ? error.message : ''

            return [path, message].filter(isNonEmpty).join(': ')
        })
        .filter(isNonEmpty)
}

/**
 * The answer itself: its detail or message, followed by any validator error lines.
 *
 * @param event - the failure, as the interceptor classified it.
 * @returns the detail the toast carries, under its message.
 */
const getDetail = (event: ApiFailureEvent): Optional<string> => {
    const base = isDefined(event.detail) ? event.detail : event.message
    const lines = [...(isDefined(base) ? [base] : []), ...getErrorLines(event.data)]

    return isNonEmpty(lines) ? lines.join('\n') : undefined
}

/**
 * Whether a status opens the toast straight away: a refused payload or a broken server.
 *
 * @param status - the answer's status line, where one came back.
 * @returns true for a 400 and for any 5xx.
 */
const opensByStatus = (status?: string): boolean => {
    const { HttpStatus } = Server
    const code = Number(status?.split(' ')[0])

    return code === HttpStatus.BAD_REQUEST || code >= HttpStatus.INTERNAL_SERVER_ERROR
}

/**
 * What the queue says about a failure the interceptor caught.
 *
 * @param event - the failure, as the interceptor classified it.
 * @returns the message to raise, carrying the answer and whatever the server said.
 */
const getFailureNotification = (event: ApiFailureEvent): NotificationDraft => {
    const face = NotificationConstants.failureFaces[event.kind]

    return {
        variant: face.variant,
        title: isDefined(event.title) ? event.title : face.title,
        message: face.message,
        kind: face.kind,
        status: event.status,
        detail: getDetail(event),
        isExpanded: opensByStatus(event.status),
        data: event.data,
    }
}

export const NotificationUtils = { getFailureNotification }
