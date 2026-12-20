import { DateTime } from '@common-utils'
import type { DurationUnit } from '@common-ux'
import type { Dictionary } from '@common-utils'

/** The unit sets and demo totals the Form story drives the duration field with. */
export const FormsConstants = {
    durationUnits: {
        all: ['year', 'month', 'week', 'day', 'hour', 'minute', 'second', 'millisecond'],
        token: ['day', 'hour', 'minute'],
        heartbeat: ['hour', 'minute'],
        single: ['second'],
    } satisfies Dictionary<DurationUnit[]>,
    durationTotals: {
        thirtyMinutes: DateTime.Units.Ms.fromMin(30),
    },
    numberOptions: [1, 5, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000],
}
