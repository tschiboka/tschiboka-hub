import { screen } from '@testing-library/react'
import { NumberOptionsTestUtils } from './NumberOptions.spec.utils'
import { Accessor } from '../../../Test'

const { Set, getCount, getTotal } = NumberOptionsTestUtils

describe('NumberOptions', () => {
    it('should use a number combobox held to its bounds', () => {
        Set.options()
        expect(getCount().Get.type()).toBe('number')
        expect(getCount().Get.attribute('min')).toBe('0')
        expect(getCount().Get.attribute('max')).toBe('3')
        expect(getCount().Get.attribute('role')).toBe('combobox')
    })

    it('should show the initial count', () => {
        Set.options({ initial: 2 })
        expect(getCount().Get.value()).toBe('2')
    })

    it('should show the placeholder instead of a zero count', () => {
        Set.options({ initial: 0, placeholder: '0' })
        expect(getCount().Get.value()).toBe('')
        expect(getCount().Get.attribute('placeholder')).toBe('0')
    })

    it('should open the list on focus', async () => {
        Set.options()
        await getCount().Do.click()
        expect(screen.getAllByRole('option')).toHaveLength(4)
    })

    it('should open the list from the chevron', async () => {
        Set.options()
        await Accessor.user.click(screen.getByRole('button', { name: 'Choose Count' }))
        expect(screen.getAllByRole('option')).toHaveLength(4)
    })

    it('should mark the current count as the selected option', async () => {
        Set.options({ initial: 2 })
        await Accessor.user.click(screen.getByRole('button', { name: 'Choose Count' }))
        expect(screen.getByRole('option', { name: '2' })).toHaveAttribute('aria-selected', 'true')
    })

    it('should set the count and close the list when an option is picked', async () => {
        Set.options()
        await Accessor.user.click(screen.getByRole('button', { name: 'Choose Count' }))
        await Accessor.user.click(screen.getByRole('option', { name: '3' }))
        expect(getTotal()).toBe('3')
        expect(screen.queryAllByRole('option')).toHaveLength(0)
    })

    it('should write a typed count into the form as a number', async () => {
        Set.options()
        await getCount().Do.clearAndType('2')
        expect(getTotal()).toBe('2')
    })

    it('should ignore a count above the maximum', async () => {
        Set.options()
        await getCount().Do.type('9')
        expect(getCount().Get.value()).toBe('')
    })

    it('should close the list on Escape', async () => {
        Set.options()
        const count = getCount()
        await count.Do.type('{ArrowDown}')
        expect(screen.getAllByRole('option').length).toBeGreaterThan(0)
        await count.Do.type('{Escape}')
        expect(screen.queryAllByRole('option')).toHaveLength(0)
    })

    it('should show the info icon when given guidance', () => {
        Set.options({ info: 'Pick from the list or type.' })
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should swap its icon for the guidance on click and close it again', async () => {
        Set.options({ info: 'Pick from the list or type.' })
        await Accessor.user.click(screen.getByRole('button', { name: 'More information' }))
        expect(screen.getByRole('note')).toHaveTextContent('Pick from the list or type.')
        expect(screen.queryByRole('button', { name: 'More information' })).not.toBeInTheDocument()
        await Accessor.user.click(screen.getByRole('button', { name: 'Close' }))
        expect(screen.queryByRole('note')).not.toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should mark its label required when asked', () => {
        Set.options({ required: true })
        expect(screen.getByText('Count')).toHaveClass('field-required')
    })

    it('should show the error it is given', () => {
        Set.options({ error: 'Out of range' })
        expect(screen.getByRole('alert')).toHaveTextContent('Out of range')
    })
})
