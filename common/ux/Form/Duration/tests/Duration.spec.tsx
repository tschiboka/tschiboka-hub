import { screen } from '@testing-library/react'
import { DateTime } from '@common-utils'
import { DurationTestUtils } from './Duration.spec.utils'
import { Test, Accessor } from '../../../Test'

const { Set } = DurationTestUtils

describe('Duration', () => {
    it('should render one input per allowed unit', () => {
        Set.duration({ units: ['day', 'hour', 'minute'] })
        expect(screen.getAllByRole('combobox')).toHaveLength(3)
    })

    it('should leave out a unit the caller does not allow', () => {
        Set.duration({ units: ['hour', 'minute'] })
        const form = Test.Form('Duration form')
        expect(form.Has.byLabel('Duration Hours')).toBe(true)
        expect(form.Has.byLabel('Duration Days')).toBe(false)
    })

    it('should use a number input held to the unit bounds', () => {
        Set.duration({ units: ['hour', 'minute'] })
        const form = Test.Form('Duration form')
        const hours = form.Input('Duration Hours')
        expect(hours.Get.type()).toBe('number')
        expect(hours.Get.attribute('min')).toBe('0')
        expect(hours.Get.attribute('max')).toBe('23')
    })

    it('should split an initial value across the units', () => {
        Set.duration({ units: ['hour', 'minute'], initial: DateTime.Units.Ms.fromMin(90) })
        const form = Test.Form('Duration form')
        expect(form.Input('Duration Hours').Get.value()).toBe('1')
        expect(form.Input('Duration Minutes').Get.value()).toBe('30')
    })

    it('should add a typed count into the total', async () => {
        Set.duration({ units: ['hour', 'minute'] })
        const form = Test.Form('Duration form')
        await form.Input('Duration Hours').Do.clearAndType('2')
        expect(screen.getByTestId('total').textContent).toBe(String(DateTime.Units.Ms.fromHour(2)))
    })

    it('should replace the value on focus instead of appending', async () => {
        Set.duration({ units: ['hour', 'minute'] })
        const form = Test.Form('Duration form')
        await form.Input('Duration Hours').Do.type('5')
        expect(form.Input('Duration Hours').Get.value()).toBe('5')
    })

    it('should ignore a letter keystroke', async () => {
        Set.duration({ units: ['hour', 'minute'] })
        const form = Test.Form('Duration form')
        await form.Input('Duration Hours').Do.type('a')
        expect(form.Input('Duration Hours').Get.value()).toBe('')
    })

    it('should ignore a count above the unit maximum', async () => {
        Set.duration({ units: ['hour', 'minute'] })
        const form = Test.Form('Duration form')
        await form.Input('Duration Hours').Do.type('24')
        expect(form.Input('Duration Hours').Get.value()).toBe('2')
    })

    it('should clear to an empty text and a zero total', async () => {
        Set.duration({ units: ['hour', 'minute'], initial: DateTime.Units.Ms.fromHour(2) })
        const form = Test.Form('Duration form')
        await form.Input('Duration Hours').Do.clear()
        expect(form.Input('Duration Hours').Get.value()).toBe('')
        expect(screen.getByTestId('total').textContent).toBe('0')
    })

    it('should open the unit list from the chevron', async () => {
        Set.duration({ units: ['hour', 'minute'] })
        const form = Test.Form('Duration form')
        await form.Button('Choose Hours').Do.click()
        expect(screen.getAllByRole('option')).toHaveLength(24)
    })

    it('should mark the current count as the selected option', async () => {
        Set.duration({ units: ['hour', 'minute'], initial: DateTime.Units.Ms.fromHour(2) })
        const form = Test.Form('Duration form')
        await form.Button('Choose Hours').Do.click()
        expect(screen.getByRole('option', { name: '2' })).toHaveAttribute('aria-selected', 'true')
    })

    it('should set the total and close the list when an option is picked', async () => {
        Set.duration({ units: ['hour', 'minute'] })
        const form = Test.Form('Duration form')
        await form.Button('Choose Hours').Do.click()
        await Accessor.user.click(screen.getByRole('option', { name: '3' }))
        expect(screen.getByTestId('total').textContent).toBe(String(DateTime.Units.Ms.fromHour(3)))
        expect(screen.queryAllByRole('option')).toHaveLength(0)
    })

    it('should close the list on Escape', async () => {
        Set.duration({ units: ['hour', 'minute'] })
        const form = Test.Form('Duration form')
        const hours = form.Input('Duration Hours')
        await hours.Do.type('{ArrowDown}')
        expect(screen.getAllByRole('option').length).toBeGreaterThan(0)
        await hours.Do.type('{Escape}')
        expect(screen.queryAllByRole('option')).toHaveLength(0)
    })

    it('should show the info icon when given guidance', () => {
        Set.duration({ info: 'One day at most.' })
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should swap its icon for the guidance on click and close it again', async () => {
        Set.duration({ info: 'One day at most.' })
        await Accessor.user.click(screen.getByRole('button', { name: 'More information' }))
        expect(screen.getByRole('note')).toHaveTextContent('One day at most.')
        expect(screen.queryByRole('button', { name: 'More information' })).not.toBeInTheDocument()
        await Accessor.user.click(screen.getByRole('button', { name: 'Close' }))
        expect(screen.queryByRole('note')).not.toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should mark its label required when asked', () => {
        Set.duration({ required: true })
        expect(screen.getByText('Duration')).toHaveClass('field-required')
    })

    it('should show the field error', () => {
        Set.duration({ units: ['hour', 'minute'], error: 'Out of range' })
        const form = Test.Form('Duration form')
        expect(form.Get.errorMsg()?.textContent).toBe('*Out of range')
    })

    it('should disable every input in a disabled fieldset', () => {
        Set.duration({ units: ['hour', 'minute'], disabled: true })
        const form = Test.Form('Duration form')
        expect(form.Input('Duration Hours').Get.isDisabled()).toBe(true)
    })
})
