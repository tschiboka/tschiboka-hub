import { describe, expect, it } from 'vitest'
import { Server, ApiMessage } from '@common-utils'
import { SettingsMocks } from './Settings.mocks'
import { SettingsTestUtils } from './Settings.spec.utils'
import { ServerTest } from '../../../tests/ServerTest'

const { createApp, buildToken } = SettingsTestUtils

describe('SettingsRouter', () => {
    it('should answer the settings to anyone', async () => {
        const settings = await ServerTest.Set.settings()

        const { status, body } = await ServerTest.Serve.request(createApp(), '/api/settings')

        expect(status).toBe(Server.HttpStatus.OK)
        expect(body).toMatchObject({
            settings: { enableUserRegistration: settings.enableUserRegistration },
        })
    })

    it('should refuse a write that carries no token', async () => {
        const { status, body } = await ServerTest.Serve.request(
            createApp(),
            '/api/settings',
            'POST',
            {},
            SettingsMocks.valid.build(),
        )

        expect(status).toBe(Server.HttpStatus.UNAUTHORIZED)
        expect(body).toMatchObject({
            message: ApiMessage.missingToken(),
            data: { reason: 'missing' },
        })
    })

    it('should refuse a write from a signed-in reader who is not an admin', async () => {
        const { status, body } = await ServerTest.Serve.request(
            createApp(),
            '/api/settings',
            'POST',
            { 'x-auth-token': buildToken(false) },
            SettingsMocks.valid.build(),
        )

        expect(status).toBe(Server.HttpStatus.FORBIDDEN)
        expect(body).toEqual({ message: ApiMessage.forbidden() })
    })

    it('should create the settings when none exist yet', async () => {
        const { status, body } = await ServerTest.Serve.request(
            createApp(),
            '/api/settings',
            'POST',
            { 'x-auth-token': buildToken(true) },
            SettingsMocks.valid.build(),
        )

        expect(status).toBe(Server.HttpStatus.CREATED)
        expect(body).toMatchObject({ settings: { maxUsers: 2 } })
    })

    it('should update the settings when they already exist', async () => {
        await ServerTest.Set.settings()

        const { status } = await ServerTest.Serve.request(
            createApp(),
            '/api/settings',
            'POST',
            { 'x-auth-token': buildToken(true) },
            SettingsMocks.valid.setValue('maxUsers', 5).build(),
        )

        expect(status).toBe(Server.HttpStatus.OK)
    })

    it('should refuse a user ceiling below the current user count', async () => {
        await ServerTest.Set.user({ userName: 'first', email: 'first@example.com' })
        await ServerTest.Set.user({ userName: 'second', email: 'second@example.com' })

        const { status, body } = await ServerTest.Serve.request(
            createApp(),
            '/api/settings',
            'POST',
            { 'x-auth-token': buildToken(true) },
            SettingsMocks.valid.setValue('maxUsers', 1).build(),
        )

        expect(status).toBe(Server.HttpStatus.BAD_REQUEST)
        expect(body).toMatchObject({ message: 'Cannot set below the 2 users already registered' })
    })
})
