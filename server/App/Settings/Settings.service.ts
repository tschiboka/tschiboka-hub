import { Server, isDefined } from '@common-utils'
import { SettingsRepository } from './Settings.repository'
import { SettingsSchema } from './Settings.schema'
import { SettingsDefaults } from './Settings.defaults'
import { UsersRepository } from '../Users'
import type { SettingsInput, ISetting } from './Settings.types'

/** Business logic for settings - persistence via the repository, validation via the schema. */
export const SettingsService = {
    /** Returns the app's settings (a singleton document). */
    get: async (): Promise<ISetting> => {
        const settings = await SettingsRepository.findOne()
        if (!settings) throw Server.ApiResponder.notFound('settings')

        return settings
    },
    /** Returns the singleton, creating it from the defaults when the database holds none. */
    getOrCreate: async (): Promise<ISetting> => {
        const existing = await SettingsRepository.findOne()
        if (existing) return existing

        try {
            const settings = SettingsRepository.create({ ...SettingsDefaults })
            await SettingsRepository.save(settings)

            return settings
        } catch (error) {
            const raced = await SettingsRepository.findOne()
            if (raced) return raced
            throw error
        }
    },
    /** Creates the app's settings, or updates them when they already exist. */
    upsert: async (input: SettingsInput): Promise<{ settings: ISetting; created: boolean }> => {
        const result = SettingsSchema.validate(input)
        if (result.error) throw Server.ApiResponder.badRequest(result.error)

        const { maxUsers } = result.value
        if (isDefined(maxUsers)) {
            const userCount = await UsersRepository.count()
            if (maxUsers < userCount)
                throw Server.ApiResponder.badRequest(
                    `Cannot set below the ${userCount} users already registered`,
                )
        }

        const existing = await SettingsRepository.findOne()
        if (existing) {
            existing.set(result.value)
            await SettingsRepository.save(existing)

            return { settings: existing, created: false }
        }

        const settings = SettingsRepository.create(result.value)
        await SettingsRepository.save(settings)

        return { settings, created: true }
    },
}
