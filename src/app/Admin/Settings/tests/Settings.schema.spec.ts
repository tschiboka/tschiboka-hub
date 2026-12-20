import { DateTime } from '@common-utils'
import { SettingsTestUtils } from './Settings.spec.utils'
import { SettingsDefaults } from '../Settings.defaults'
import { SettingsSchema } from '../Settings.schema'

const { schema } = SettingsSchema
const { defaults } = SettingsDefaults
const { withField } = SettingsTestUtils

describe('Settings.schema', () => {
    it('should accept the defaults', () => expect(schema.isValidSync(defaults)).toBe(true))

    it('should accept a filled settings form', () =>
        expect(
            schema.isValidSync(
                withField({
                    maxUsers: 10000,
                    enableMaintenanceMode: true,
                    enableUserRegistration: true,
                    enabledFeatures: ['xmas2025', 'beta-feature'],
                }),
            ),
        ).toBe(true))

    it('should accept an empty feature list', () =>
        expect(schema.isValidSync(withField({ enabledFeatures: [] }))).toBe(true))

    it('should reject a user count below one', () =>
        expect(schema.isValidSync(withField({ maxUsers: 0 }))).toBe(false))

    it('should reject a user count above the ceiling', () =>
        expect(schema.isValidSync(withField({ maxUsers: 10001 }))).toBe(false))

    it('should reject a fractional user count', () =>
        expect(schema.isValidSync(withField({ maxUsers: 1.5 }))).toBe(false))

    it('should reject a feature name shorter than the minimum', () =>
        expect(schema.isValidSync(withField({ enabledFeatures: ['abc'] }))).toBe(false))

    it('should say how short a feature name may be', () =>
        expect(() => schema.validateSync(withField({ enabledFeatures: ['abc'] }))).toThrow(
            'Enabled features must be at least 5 characters',
        ))

    it('should reject a feature name longer than the maximum', () =>
        expect(schema.isValidSync(withField({ enabledFeatures: ['a'.repeat(21)] }))).toBe(false))

    it('should say how long a feature name may be', () =>
        expect(() => schema.validateSync(withField({ enabledFeatures: ['a'.repeat(21)] }))).toThrow(
            'Enabled features must be at most 20 characters',
        ))

    it('should reject a repeated feature name', () =>
        expect(schema.isValidSync(withField({ enabledFeatures: ['alpha', 'alpha'] }))).toBe(false))

    it('should say a repeated feature name is not allowed', () =>
        expect(() =>
            schema.validateSync(withField({ enabledFeatures: ['alpha', 'alpha'] })),
        ).toThrow('Enabled features must be unique'))

    it('should reject a feature name outside the slug alphabet', () =>
        expect(schema.isValidSync(withField({ enabledFeatures: ['Feature Name'] }))).toBe(false))

    it('should say what a feature name may contain', () =>
        expect(() => schema.validateSync(withField({ enabledFeatures: ['Feature Name'] }))).toThrow(
            'Enabled features allows only lower-case letters, digits and hyphens',
        ))

    it('should reject a token expiry below the floor', () =>
        expect(
            schema.isValidSync(
                withField({ registrationTokensExpireInMs: DateTime.Units.Ms.fromMin(29) }),
            ),
        ).toBe(false))

    it('should reject a session expiry above the ceiling', () =>
        expect(
            schema.isValidSync(
                withField({ sessionTokensExpireInMs: DateTime.Units.Ms.fromHour(25) }),
            ),
        ).toBe(false))

    it('should reject a heartbeat below the floor', () =>
        expect(
            schema.isValidSync(withField({ sessionHeartbeatInMs: DateTime.Units.Ms.fromMin(59) })),
        ).toBe(false))

    it('should say how few users the ceiling may allow', () =>
        expect(() => schema.validateSync(withField({ maxUsers: 0 }))).toThrow(
            'Max users must be at least 1 user',
        ))

    it('should say how short a token expiry may be', () =>
        expect(() =>
            schema.validateSync(
                withField({ registrationTokensExpireInMs: DateTime.Units.Ms.fromMin(29) }),
            ),
        ).toThrow('Registration token expiry must be at least 30 minutes'))

    it('should say how long a session expiry may be', () =>
        expect(() =>
            schema.validateSync(
                withField({ sessionTokensExpireInMs: DateTime.Units.Ms.fromHour(25) }),
            ),
        ).toThrow('Session token expiry must be at most 24 hours'))

    it('should say how short a heartbeat may be', () =>
        expect(() =>
            schema.validateSync(withField({ sessionHeartbeatInMs: DateTime.Units.Ms.fromMin(59) })),
        ).toThrow('Session heartbeat must be at least 1 hour'))
})
