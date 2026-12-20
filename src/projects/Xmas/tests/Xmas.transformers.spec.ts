import moment from 'moment'
import { describe, it, expect } from 'vitest'
import { DateTime } from '@common-utils'
import { XmasMocks } from './Xmas.mocks'
import { XmasTransformers } from '../Xmas.transformers'

describe('XmasTransformers', () => {
    it('should map the form onto the payload with the signing user', () =>
        expect(
            XmasTransformers.Request.toPost(
                { name: 'TestUser', message: 'Merry Christmas!' },
                XmasMocks.user,
            ),
        ).toEqual({
            name: 'TestUser',
            message: 'Merry Christmas!',
            userId: 'test-user-id',
        }))

    it('should format the message date for the table row', () => {
        const [message] = XmasMocks.xmasMessages

        expect(XmasTransformers.View.toMessageRow(message).date).toBe(
            moment(message.createdAt).format(DateTime.Formats.DisplayDateTime),
        )
    })
})
