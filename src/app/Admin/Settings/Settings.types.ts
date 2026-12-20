/** The settings form's field values: the wire fields, with features held as a list of names. */
export type SettingsFormData = {
    maxUsers: number
    enableMaintenanceMode: boolean
    enableUserRegistration: boolean
    enabledFeatures: string[]
    registrationTokensExpireInMs: number
    sessionTokensExpireInMs: number
    sessionHeartbeatInMs: number
}
