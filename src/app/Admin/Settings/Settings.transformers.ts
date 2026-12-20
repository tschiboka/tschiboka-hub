import { Transformer } from '@common-utils'
import type { PostSettingsPayload, SettingsResource } from '@api/app'
import type { SettingsFormData } from './Settings.types'

/**
 * The form's settings as the API payload.
 *
 * @param formData - the settings form's field values.
 * @returns the settings payload the upsert route takes.
 */
const toPost = ({
    maxUsers,
    enableMaintenanceMode,
    enableUserRegistration,
    enabledFeatures,
    registrationTokensExpireInMs,
    sessionTokensExpireInMs,
    sessionHeartbeatInMs,
}: SettingsFormData): PostSettingsPayload => ({
    maxUsers,
    enableMaintenanceMode,
    enableUserRegistration,
    enabledFeatures,
    registrationTokensExpireInMs,
    sessionTokensExpireInMs,
    sessionHeartbeatInMs,
})

/**
 * The live settings as the form's field values.
 *
 * @param settings - the settings the API returned.
 * @returns the form values.
 */
const toFormData = ({
    maxUsers,
    enableMaintenanceMode,
    enableUserRegistration,
    enabledFeatures,
    registrationTokensExpireInMs,
    sessionTokensExpireInMs,
    sessionHeartbeatInMs,
}: SettingsResource): SettingsFormData => ({
    maxUsers,
    enableMaintenanceMode,
    enableUserRegistration,
    enabledFeatures,
    registrationTokensExpireInMs,
    sessionTokensExpireInMs,
    sessionHeartbeatInMs,
})

export const SettingsTransformers = Transformer.Create({
    Request: { toPost },
    Form: { toFormData },
})
