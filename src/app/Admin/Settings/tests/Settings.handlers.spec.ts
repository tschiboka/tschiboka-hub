import { SettingsTestUtils } from './Settings.spec.utils'
import { SettingsHandlers } from '../Settings.handlers'

const { withField } = SettingsTestUtils

describe('Settings.handlers', () =>
    it('should hand the mapped payload to upsert', async () => {
        const upsert = vi.fn().mockResolvedValue(undefined)

        await SettingsHandlers.submit(withField({ enabledFeatures: ['alpha'] }), upsert)

        expect(upsert).toHaveBeenCalledWith(expect.objectContaining({ enabledFeatures: ['alpha'] }))
    }))
