import { SettingsConstants } from './Settings.constants'
import type { SettingsFormData } from './Settings.types'

/** The settings form's starting values, before the live settings replace them. */
export const SettingsDefaults = {
    defaults: {
        maxUsers: SettingsConstants.fieldLimits.maxUsers.min,
        enableMaintenanceMode: false,
        enableUserRegistration: false,
        enabledFeatures: [],
        registrationTokensExpireInMs:
            SettingsConstants.fieldLimits.registrationTokensExpireInMs.min,
        sessionTokensExpireInMs: SettingsConstants.fieldLimits.sessionTokensExpireInMs.max,
        sessionHeartbeatInMs: SettingsConstants.fieldLimits.sessionHeartbeatInMs.min,
    } satisfies SettingsFormData,
}
