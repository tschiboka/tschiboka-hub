import Joi from 'joi'
import { DateTime, Regexp, ValidationMessage } from '@common-utils'
import { SettingsConstants } from './Settings.constants'
import type { ValidationResult } from 'joi'
import type { SettingsInput } from './Settings.types'

const {
    maxUsers,
    enabledFeatures,
    registrationTokensExpireInMs,
    sessionTokensExpireInMs,
    sessionHeartbeatInMs,
} = SettingsConstants.fieldLimits

const toMinutes = DateTime.Units.Ms.toMin
const toHours = DateTime.Units.Ms.toHour

const schema = Joi.object({
    maxUsers: Joi.number()
        .integer()
        .min(maxUsers.min)
        .max(maxUsers.max)
        .positive()
        .messages({
            'number.min': ValidationMessage.Bound('max users', maxUsers.min, 'user', 'at least'),
            'number.max': ValidationMessage.Bound('max users', maxUsers.max, 'users', 'at most'),
        }),
    enableMaintenanceMode: Joi.boolean(),
    enableUserRegistration: Joi.boolean(),
    enabledFeatures: Joi.array()
        .unique()
        .items(
            Joi.string()
                .min(enabledFeatures.min)
                .max(enabledFeatures.max)
                .pattern(Regexp.Slug)
                .messages({
                    'string.min': ValidationMessage.Bound(
                        'enabled features',
                        enabledFeatures.min,
                        'characters',
                        'at least',
                    ),
                    'string.max': ValidationMessage.Bound(
                        'enabled features',
                        enabledFeatures.max,
                        'characters',
                        'at most',
                    ),
                    'string.pattern.base': ValidationMessage.Allowed(
                        'enabled features',
                        'lower-case letters, digits and hyphens',
                    ),
                }),
        )
        .messages({ 'array.unique': ValidationMessage.Unique('enabled features') }),
    registrationTokensExpireInMs: Joi.number()
        .min(registrationTokensExpireInMs.min)
        .max(registrationTokensExpireInMs.max)
        .messages({
            'number.min': ValidationMessage.Bound(
                'registration token expiry',
                toMinutes(registrationTokensExpireInMs.min),
                'minutes',
                'at least',
            ),
            'number.max': ValidationMessage.Bound(
                'registration token expiry',
                toHours(registrationTokensExpireInMs.max),
                'hours',
                'at most',
            ),
        }),
    sessionTokensExpireInMs: Joi.number()
        .min(sessionTokensExpireInMs.min)
        .max(sessionTokensExpireInMs.max)
        .messages({
            'number.min': ValidationMessage.Bound(
                'session token expiry',
                toMinutes(sessionTokensExpireInMs.min),
                'minutes',
                'at least',
            ),
            'number.max': ValidationMessage.Bound(
                'session token expiry',
                toHours(sessionTokensExpireInMs.max),
                'hours',
                'at most',
            ),
        }),
    sessionHeartbeatInMs: Joi.number()
        .min(sessionHeartbeatInMs.min)
        .max(sessionHeartbeatInMs.max)
        .messages({
            'number.min': ValidationMessage.Bound(
                'session heartbeat',
                toHours(sessionHeartbeatInMs.min),
                'hour',
                'at least',
            ),
            'number.max': ValidationMessage.Bound(
                'session heartbeat',
                toHours(sessionHeartbeatInMs.max),
                'hours',
                'at most',
            ),
        }),
})

export const SettingsSchema = {
    validate: (settings: SettingsInput): ValidationResult<SettingsInput> =>
        schema.validate(settings),
    schema,
}
