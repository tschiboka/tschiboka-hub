import { SettingsTransformers } from './Settings.transformers'
import type { PostSettingsPayload } from '@api/app'
import type { SettingsFormData } from './Settings.types'

/** The settings form's one flow: it maps the fields to the payload, then upserts them. */
export const SettingsHandlers = {
    submit: async (
        formData: SettingsFormData,
        upsert: (payload: PostSettingsPayload) => Promise<unknown>,
    ): Promise<void> => {
        const payload = SettingsTransformers.Request.toPost(formData)

        await upsert(payload)
    },
}
