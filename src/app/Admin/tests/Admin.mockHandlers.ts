import { MockBuilder, RequestBuilder, HttpMethods } from '@common-ux/Test'
import { Server } from '@common-utils'
import { SettingsMocks } from '@common-mocks'
import { AdminMocks } from './Admin.mocks'

/** POST /api/schedule/daily-breakdown — succeeds with a success flag. */
const postDailyBreakdown = RequestBuilder({
    path: '/api/schedule/daily-breakdown',
    method: HttpMethods.POST,
    response: AdminMocks.dailyBreakdown,
})

/** POST /api/schedule/daily-breakdown — rejected with a server message. */
const postDailyBreakdownRejected = RequestBuilder({
    path: '/api/schedule/daily-breakdown',
    method: HttpMethods.POST,
    status: Server.HttpStatus.BAD_REQUEST,
    response: AdminMocks.dailyBreakdownRejected,
})

/** POST /api/schedule/daily-breakdown — rejected without a message of its own. */
const postDailyBreakdownRejectedNoMessage = RequestBuilder({
    path: '/api/schedule/daily-breakdown',
    method: HttpMethods.POST,
    status: Server.HttpStatus.BAD_REQUEST,
    response: AdminMocks.dailyBreakdownRejectedNoMessage,
})

/** POST /api/schedule/daily-breakdown — held open until the test releases it. */
const holdDailyBreakdown = () =>
    RequestBuilder({
        path: '/api/schedule/daily-breakdown',
        method: HttpMethods.POST,
        response: AdminMocks.dailyBreakdown,
        hold: true,
    })

/** POST /api/breakdowns/backfill — succeeds with an upsert count. */
const postBackfill = RequestBuilder({
    path: '/api/breakdowns/backfill',
    method: HttpMethods.POST,
    response: AdminMocks.backfill,
})

/** POST /api/breakdowns/backfill — held open until the test releases it. */
const holdBackfill = () =>
    RequestBuilder({
        path: '/api/breakdowns/backfill',
        method: HttpMethods.POST,
        response: AdminMocks.backfill,
        hold: true,
    })

/** GET /api/settings — the live settings the form fills itself from. */
const getSettings = RequestBuilder({
    path: '/api/settings',
    method: HttpMethods.GET,
    response: MockBuilder({ settings: SettingsMocks.build() }),
})

/** POST /api/settings — the upsert takes the form's payload and answers the saved settings. */
const postSettings = RequestBuilder({
    path: '/api/settings',
    method: HttpMethods.POST,
    request: AdminMocks.settingsPayload,
    response: MockBuilder({ settings: SettingsMocks.build() }),
})

export const AdminMockHandlers = {
    Backfill: {
        Hold: holdBackfill,
        Post: postBackfill,
    },
    DailyBreakdown: {
        Hold: holdDailyBreakdown,
        Post: postDailyBreakdown,
        PostRejected: postDailyBreakdownRejected,
        PostRejectedNoMessage: postDailyBreakdownRejectedNoMessage,
    },
    Settings: {
        Get: getSettings,
        Post: postSettings,
    },
    Defaults: [postDailyBreakdown, postBackfill, getSettings, postSettings],
}
