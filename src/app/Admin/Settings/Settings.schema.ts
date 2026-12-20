import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { DateTime, Regexp, ValidationMessage } from '@common-utils'
import { SettingsConstants } from './Settings.constants'
import type { ObjectSchema } from 'yup'
import type { SettingsFormData } from './Settings.types'

const {
    maxUsers,
    enabledFeatures,
    registrationTokensExpireInMs,
    sessionTokensExpireInMs,
    sessionHeartbeatInMs,
} = SettingsConstants.fieldLimits

const toMinutes = DateTime.Units.Ms.toMin
const toHours = DateTime.Units.Ms.toHour

/**
 * What the settings form accepts: whole counts and durations inside their bands — bounds stored
 * in ms, spoken to the reader in minutes and hours — and a list of unique slug feature names 5
 * to 20 characters long.
 */
const schema: ObjectSchema<SettingsFormData> = yup.object({
    maxUsers: yup
        .number()
        .required()
        .integer()
        .min(maxUsers.min, ValidationMessage.Bound('max users', maxUsers.min, 'user', 'at least'))
        .max(maxUsers.max, ValidationMessage.Bound('max users', maxUsers.max, 'users', 'at most')),
    enableMaintenanceMode: yup.boolean().required(),
    enableUserRegistration: yup.boolean().required(),
    enabledFeatures: yup
        .array()
        .of(yup.string().defined())
        .required()
        .test(
            'features-min',
            ValidationMessage.Bound(
                'enabled features',
                enabledFeatures.min,
                'characters',
                'at least',
            ),
            (value) => (value ?? []).every((feature) => feature.length >= enabledFeatures.min),
        )
        .test(
            'features-max',
            ValidationMessage.Bound(
                'enabled features',
                enabledFeatures.max,
                'characters',
                'at most',
            ),
            (value) => (value ?? []).every((feature) => feature.length <= enabledFeatures.max),
        )
        .test('features-unique', ValidationMessage.Unique('enabled features'), (value) => {
            const features = value ?? []
            return new Set(features).size === features.length
        })
        .test(
            'features-slug',
            ValidationMessage.Allowed('enabled features', 'lower-case letters, digits and hyphens'),
            (value) => (value ?? []).every((feature) => Regexp.Slug.test(feature)),
        ),
    registrationTokensExpireInMs: yup
        .number()
        .required()
        .min(
            registrationTokensExpireInMs.min,
            ValidationMessage.Bound(
                'registration token expiry',
                toMinutes(registrationTokensExpireInMs.min),
                'minutes',
                'at least',
            ),
        )
        .max(
            registrationTokensExpireInMs.max,
            ValidationMessage.Bound(
                'registration token expiry',
                toHours(registrationTokensExpireInMs.max),
                'hours',
                'at most',
            ),
        ),
    sessionTokensExpireInMs: yup
        .number()
        .required()
        .min(
            sessionTokensExpireInMs.min,
            ValidationMessage.Bound(
                'session token expiry',
                toMinutes(sessionTokensExpireInMs.min),
                'minutes',
                'at least',
            ),
        )
        .max(
            sessionTokensExpireInMs.max,
            ValidationMessage.Bound(
                'session token expiry',
                toHours(sessionTokensExpireInMs.max),
                'hours',
                'at most',
            ),
        ),
    sessionHeartbeatInMs: yup
        .number()
        .required()
        .min(
            sessionHeartbeatInMs.min,
            ValidationMessage.Bound(
                'session heartbeat',
                toHours(sessionHeartbeatInMs.min),
                'hour',
                'at least',
            ),
        )
        .max(
            sessionHeartbeatInMs.max,
            ValidationMessage.Bound(
                'session heartbeat',
                toHours(sessionHeartbeatInMs.max),
                'hours',
                'at most',
            ),
        ),
})

export const SettingsSchema = {
    schema,
    resolver: yupResolver(schema),
}
