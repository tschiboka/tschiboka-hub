import { SettingsMocks } from '@common-mocks'
import { SettingsTestUtils } from './Settings.spec.utils'
import { SettingsTransformers } from '../Settings.transformers'
import type { SettingsResource } from '@api/app'

const { withField } = SettingsTestUtils

describe('Settings.transformers', () => {
    it('should keep the feature names as returned', () =>
        expect(
            SettingsTransformers.Form.toFormData(
                SettingsMocks.modify({ enabledFeatures: ['alpha', 'beta'] }).build(),
            ).enabledFeatures,
        ).toEqual(['alpha', 'beta']))

    it('should keep the other fields as returned', () => {
        const settings = SettingsMocks.build()

        expect(SettingsTransformers.Form.toFormData(settings).maxUsers).toBe(settings.maxUsers)
    })

    it('should hand the feature names to the payload', () =>
        expect(
            SettingsTransformers.Request.toPost(withField({ enabledFeatures: ['alpha', 'beta'] }))
                .enabledFeatures,
        ).toEqual(['alpha', 'beta']))

    it('should hand an empty feature list as an empty array', () =>
        expect(
            SettingsTransformers.Request.toPost(withField({ enabledFeatures: [] })).enabledFeatures,
        ).toEqual([]))

    it('should keep the other fields as typed', () => {
        const payload = SettingsTransformers.Request.toPost(withField({ maxUsers: 42 }))

        expect(payload.maxUsers).toBe(42)
    })

    it('should drop fields the form does not own', () => {
        const settings = {
            ...SettingsMocks.build(),
            _id: '64b000000000000000000000',
        } as SettingsResource

        expect(SettingsTransformers.Form.toFormData(settings)).not.toHaveProperty('_id')
    })
})
