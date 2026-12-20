import { NotificationMocks } from './Notification.mocks'
import { NotificationUtils } from '../Notification.utils'
import { NotificationConstants } from '../Notification.constants'

describe('NotificationUtils', () => {
    it.each(NotificationMocks.raisedKinds)('should raise a %s failure', (kind) =>
        expect(NotificationUtils.getFailureNotification({ kind })).toBeDefined(),
    )

    it('should take the title and the detail the answer wrote', () => {
        const notification = NotificationUtils.getFailureNotification(NotificationMocks.richFailure)

        expect(notification).toMatchObject({
            title: NotificationMocks.richFailure.title,
            detail: NotificationMocks.richFailure.detail,
            data: NotificationMocks.richFailure.data,
        })
    })

    it('should carry the answer and what the server said', () => {
        const notification = NotificationUtils.getFailureNotification(
            NotificationMocks.serverFailure,
        )

        expect(notification).toMatchObject({
            status: NotificationMocks.serverFailure.status,
            detail: NotificationMocks.serverFailure.message,
        })
    })

    it('should word the message from the face rather than the server', () => {
        const notification = NotificationUtils.getFailureNotification(
            NotificationMocks.serverFailure,
        )

        expect(notification.message).toBe(NotificationConstants.failureFaces.server.message)
    })

    it('should word an invalid failure from the invalid face', () => {
        const notification = NotificationUtils.getFailureNotification(
            NotificationMocks.invalidFailure,
        )

        expect(notification.message).toBe(NotificationConstants.failureFaces.invalid.message)
    })

    it('should append the validator errors to the detail', () => {
        const notification = NotificationUtils.getFailureNotification(
            NotificationMocks.invalidFailure,
        )

        expect(notification.detail).toBe(
            `${NotificationMocks.invalidFailure.message}\nmaxUsers: must be less than or equal to 10000`,
        )
    })

    it('should open a 400 failure straight away', () => {
        const notification = NotificationUtils.getFailureNotification(
            NotificationMocks.invalidFailure,
        )

        expect(notification.isExpanded).toBe(true)
    })

    it('should open a 5xx failure straight away', () => {
        const notification = NotificationUtils.getFailureNotification(
            NotificationMocks.serverFailure,
        )

        expect(notification.isExpanded).toBe(true)
    })

    it('should keep other failures closed by default', () => {
        const notification = NotificationUtils.getFailureNotification(
            NotificationMocks.notFoundFailure,
        )

        expect(notification.isExpanded).toBe(false)
    })
})
