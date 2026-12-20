import { SettingsDefaults } from '../Settings.defaults'
import type { SettingsFormData } from '../Settings.types'

const { defaults } = SettingsDefaults

/**
 * The form defaults with the fields a case cares about overridden.
 *
 * @param overrides - the fields the case changes.
 * @returns a full settings form.
 */
const withField = (overrides: Partial<SettingsFormData>) => ({ ...defaults, ...overrides })

export const SettingsTestUtils = { withField }
