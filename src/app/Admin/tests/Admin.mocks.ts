import { MockBuilder } from '@common-ux/Test'
import { SettingsMocks, TestMocks } from '@common-mocks'
import type {
    PostBackfillResponse,
    PostDailyBreakdownResponse,
    PostSettingsPayload,
} from '@api/app'
import type { ErrorResponse } from '@common-utils'

const backfill = MockBuilder<PostBackfillResponse>({ upserted: 3 })
const dailyBreakdown = MockBuilder<PostDailyBreakdownResponse>({ success: true })
const settingsPayload = MockBuilder<PostSettingsPayload>(SettingsMocks.build())

export const AdminMocks = {
    backfill,
    dailyBreakdown,
    settingsPayload,
    dailyBreakdownRejected: MockBuilder<ErrorResponse>({ message: TestMocks.message }),
    dailyBreakdownRejectedNoMessage: MockBuilder({ message: undefined }),
    /** The response as the page prints it — the fragment a spec asserts on, beside its mock. */
    expected: {
        backfill: `"upserted": ${String(backfill.build().upserted)}`,
        dailyBreakdown: `"success": ${String(dailyBreakdown.build().success)}`,
    },
}
