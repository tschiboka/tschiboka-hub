import { FormTestUtils } from '../../tests/Form.spec.utils'
import { Test } from '../../../Test'

const { Set, FORM_LABEL } = FormTestUtils

describe('Input', () => {
    it('should render a text input', () => {
        Set.input()
        const form = Test.Form(FORM_LABEL)
        const input = form.Input('Text')
        expect(input.Get.type()).toBe('text')
    })

    it('should accept user input', async () => {
        Set.input()
        const form = Test.Form(FORM_LABEL)
        const input = form.Input('Text')
        await input.Do.type('hello')
        expect(input.Get.value()).toBe('hello')
    })

    it('should render with the correct type', () => {
        Set.input({ type: 'email' })
        const form = Test.Form(FORM_LABEL)
        const input = form.Input('Text')
        expect(input.Get.type()).toBe('email')
    })

    it('should render reveal password icon when addRevealPasswordIcon is true', () => {
        Set.password()
        const form = Test.Form(FORM_LABEL)
        const input = form.Input('Password')
        expect(input.Get.type()).toBe('password')
        expect(form.Get.byLabel('Toggle password visibility')).toBeInTheDocument()
    })

    it('should toggle password visibility when reveal icon is clicked', async () => {
        const setReveal = vi.fn()
        Set.password({ revealPassword: false, setRevealPassword: setReveal })
        const form = Test.Form(FORM_LABEL)
        const toggle = form.Button('Toggle password visibility')
        await toggle.Do.click()
        expect(setReveal).toHaveBeenCalledWith(true)
    })

    it('should show text type when revealPassword is true', () => {
        Set.password({ revealPassword: true })
        const form = Test.Form(FORM_LABEL)
        const input = form.Input('Password')
        expect(input.Get.type()).toBe('text')
    })
})
describe('Input type="date"', () => {
    it('should add has-value class when date has a value', () => {
        Set.inputDateWithValue()
        const input = document.querySelector('input[type="date"]')
        expect(input).toHaveClass('has-value')
    })

    it('should not add has-value class when date is empty', () => {
        Set.inputDateEmpty()
        const input = document.querySelector('input[type="date"]')
        expect(input).not.toHaveClass('has-value')
    })
})
