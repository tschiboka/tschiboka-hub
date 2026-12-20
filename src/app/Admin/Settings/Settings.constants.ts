import { DateTime } from '@common-utils'
import type { DurationUnit } from '@common-ux'
import type { Dictionary } from '@common-utils'

/** Bounds and starting values the settings form holds each field to, mirroring the server's limits. */
export const SettingsConstants = {
    fieldLimits: {
        maxUsers: { min: 1, max: 10000 },
        enabledFeatures: { min: 5, max: 20 },
        registrationTokensExpireInMs: {
            min: DateTime.Units.Ms.fromMin(30),
            max: DateTime.Units.Ms.fromHour(24),
        },
        sessionTokensExpireInMs: {
            min: DateTime.Units.Ms.fromMin(30),
            max: DateTime.Units.Ms.fromHour(24),
        },
        sessionHeartbeatInMs: {
            min: DateTime.Units.Ms.fromHour(1),
            max: DateTime.Units.Ms.fromDay(),
        },
    },
    units: {
        token: ['day', 'hour', 'minute'],
        heartbeat: ['hour', 'minute'],
    } satisfies Dictionary<DurationUnit[]>,
    /** The guidance each host's i opens. */
    info: {
        form: 'Settings apply to the whole app as soon as they are saved. Open sessions pick a change up at their next heartbeat.',
        users: 'Who may join the app: Max users is the cap on accounts, User registration lets visitors create their own, and Registration token expiry is how long an emailed invite stays usable.',
        sessions:
            'How long a signed-in session lasts, and how often it is checked against the server.',
        application: 'What every visitor sees, and which features stay switched on for them.',
        maintenanceMode:
            'While on, every visitor sees the maintenance page and nobody can sign in.',
        enabledFeatures:
            'Lower-case letters, digits and hyphens only, 5 to 20 characters and unique, like beta-feature or xmas2025.',
    },
} as const
