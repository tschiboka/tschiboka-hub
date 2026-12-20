import { screen } from '@testing-library/react'
import { NumberIncrementTestUtils } from './NumberIncrement.spec.utils'
import { Accessor } from '../../../Test'

const { Set, getCount, getField, getButton } = NumberIncrementTestUtils

describe('NumberIncrement', () => {
    it('should use a number input held to its bounds', () => {
        Set.number({ min: 1, max: 10 })
        expect(getCount().Get.type()).toBe('number')
        expect(getCount().Get.attribute('min')).toBe('1')
        expect(getCount().Get.attribute('max')).toBe('10')
    })

    it('should show the initial value', () => {
        Set.number({ initial: 42 })
        expect(getCount().Get.value()).toBe('42')
    })

    it('should show the placeholder instead of a zero value', () => {
        Set.number({ initial: 0, placeholder: '0' })
        expect(getCount().Get.value()).toBe('')
        expect(getCount().Get.attribute('placeholder')).toBe('0')
    })

    it('should step the count up', async () => {
        Set.number({ initial: 2 })
        await getButton('Increase Count').Do.click()
        expect(screen.getByTestId('total').textContent).toBe('3')
        expect(getCount().Get.value()).toBe('3')
    })

    it('should step the count down', async () => {
        Set.number({ initial: 2 })
        await getButton('Decrease Count').Do.click()
        expect(screen.getByTestId('total').textContent).toBe('1')
    })

    it('should land on the minimum when stepped up from empty', async () => {
        Set.number({ initial: 0, min: 1, max: 10 })
        await getButton('Increase Count').Do.click()
        expect(screen.getByTestId('total').textContent).toBe('1')
    })

    it('should disable the decrease button on the minimum', () => {
        Set.number({ initial: 1, min: 1, max: 10 })
        expect(getButton('Decrease Count').Get.isDisabled()).toBe(true)
        expect(getButton('Increase Count').Get.isDisabled()).toBe(false)
    })

    it('should disable the increase button on the maximum', () => {
        Set.number({ initial: 10, min: 1, max: 10 })
        expect(getButton('Increase Count').Get.isDisabled()).toBe(true)
        expect(getButton('Decrease Count').Get.isDisabled()).toBe(false)
    })

    it('should write a typed count into the form as a number', async () => {
        Set.number()
        await getCount().Do.clearAndType('25')
        expect(screen.getByTestId('total').textContent).toBe('25')
    })

    it('should ignore a count above the maximum', async () => {
        Set.number({ min: 1, max: 50 })
        await getCount().Do.type('99')
        expect(getCount().Get.value()).toBe('9')
    })

    it('should ignore a letter keystroke', async () => {
        Set.number()
        await getCount().Do.type('a')
        expect(getCount().Get.value()).toBe('')
    })

    it('should show the error the field carries', () => {
        Set.number({ error: 'Bad count' })
        expect(screen.getByRole('alert')).toHaveTextContent('Bad count')
    })

    it('should show the info icon when given guidance', () => {
        Set.number({ info: 'Between 1 and 100.' })
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should swap its icon for the guidance on click and close it again', async () => {
        Set.number({ info: 'Between 1 and 100.' })
        await Accessor.user.click(screen.getByRole('button', { name: 'More information' }))
        expect(screen.getByRole('note')).toHaveTextContent('Between 1 and 100.')
        expect(screen.queryByRole('button', { name: 'More information' })).not.toBeInTheDocument()
        await Accessor.user.click(screen.getByRole('button', { name: 'Close' }))
        expect(screen.queryByRole('note')).not.toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should mark its label required when asked', () => {
        Set.number({ required: true })
        expect(screen.getByText('Count')).toHaveClass('field-required')
    })

    it('should draw at md by default', () => {
        Set.number()
        expect(getField()).toHaveClass('number-field--md')
    })

    it('should carry the chosen size class', () => {
        Set.number({ size: 'lg' })
        expect(getField()).toHaveClass('number-field--lg')
    })

    it('should disable the box and its buttons when asked', () => {
        Set.number({ disabled: true })
        expect(getCount().node).toBeDisabled()
        expect(getButton('Decrease Count').Get.isDisabled()).toBe(true)
        expect(getButton('Increase Count').Get.isDisabled()).toBe(true)
    })
})
