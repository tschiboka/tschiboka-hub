import { waitFor } from '@testing-library/react'
import { Test } from '@shared-components/Screen/tests'
import { SettingsMocks } from '@common-mocks'
import { AdminHarness } from '../../tests/Admin.harness'
import { AdminMockHandlers } from '../../tests/Admin.mockHandlers'

describe('Settings', () => {
    it('should fill the fields from the live settings', async () => {
        const harness = AdminHarness.Render()
        await harness.Get.settings().Do.toggle()
        const form = Test.Form('Settings form')

        await waitFor(() =>
            expect(form.Input('Registration token expiry Days').Get.value()).toBe('1'),
        )

        expect(form.Input('Max users').Get.value()).toBe(String(SettingsMocks.build().maxUsers))
        expect(form.Checkbox('User registration').Get.isChecked()).toBe(true)
        expect(form.Checkbox('Maintenance mode').Get.isChecked()).toBe(false)
    })

    it('should save the settings through the upsert', async () => {
        const harness = AdminHarness.Render()
        await harness.Get.settings().Do.toggle()
        const form = Test.Form('Settings form')

        await waitFor(() =>
            expect(form.Input('Registration token expiry Days').Get.value()).toBe('1'),
        )
        await form.Button('Save settings').Do.click()

        await waitFor(() => expect(AdminMockHandlers.Settings.Post.callCount()).toBeGreaterThan(0))
    })
})
