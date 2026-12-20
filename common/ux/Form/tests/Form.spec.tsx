import { screen } from '@testing-library/react'
import { FormTestUtils } from './Form.spec.utils'
import { Test, Accessor } from '../../Test'
import type { FormEvent } from 'react'

const { Set, FORM_LABEL } = FormTestUtils

describe('FormElement', () => {
    it('should render children', () => {
        Set.formElement({ children: <span>child</span> })
        expect(screen.getByText('child')).toBeInTheDocument()
    })

    it('should render a form element', () => {
        const { container } = Set.formElement({ children: <span>child</span> })
        expect(container.querySelector('form')).toBeInTheDocument()
    })

    it('should show the info icon when given guidance', () => {
        Set.formElement({ children: <span>child</span>, info: 'Every field is required.' })
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should swap its icon for the guidance on click and close it again', async () => {
        Set.formElement({ children: <span>child</span>, info: 'Every field is required.' })
        await Accessor.user.click(screen.getByRole('button', { name: 'More information' }))
        expect(screen.getByRole('note')).toHaveTextContent('Every field is required.')
        expect(screen.queryByRole('button', { name: 'More information' })).not.toBeInTheDocument()
        await Accessor.user.click(screen.getByRole('button', { name: 'Close' }))
        expect(screen.queryByRole('note')).not.toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should set aria-label', () => {
        Set.formElement({ ariaLabel: 'Login form', children: <span>child</span> })
        expect(screen.getByLabelText('Login form')).toBeInTheDocument()
    })

    it('should apply className', () => {
        const { container } = Set.formElement({
            className: 'custom-form',
            children: <span>child</span>,
        })
        expect(container.querySelector('form')).toHaveClass('custom-form')
    })

    it('should apply inline style', () => {
        const { container } = Set.formElement({
            style: { maxWidth: '500px' },
            children: <span>child</span>,
        })
        expect(container.querySelector('form')).toHaveStyle({ maxWidth: '500px' })
    })

    it('should call onSubmit when submitted', async () => {
        const onSubmit = vi.fn((e: FormEvent) => e.preventDefault())
        Set.formElement({
            onSubmit,
            children: <button type="submit">Submit</button>,
        })
        await Accessor.user.click(screen.getByText('Submit'))
        expect(onSubmit).toHaveBeenCalledTimes(1)
    })

    it('should pass native form attributes', () => {
        const { container } = Set.formElement({
            autoComplete: 'off',
            noValidate: true,
            children: <span>child</span>,
        })
        const form = container.querySelector('form')
        expect(form).toHaveAttribute('autocomplete', 'off')
        expect(form).toHaveAttribute('novalidate')
    })
})
describe('Error rendering', () => {
    it('should show error message on Input', () => {
        Set.inputWithError()
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.errorMsg()).toBeInTheDocument()
        expect(form.Get.errorMsg()!.textContent).toBe('*Field is required')
    })

    it('should show error message on TextArea', () => {
        Set.textAreaWithError()
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.errorMsg()).toBeInTheDocument()
        expect(form.Get.errorMsg()!.textContent).toBe('*Too long')
    })

    it('should show error message on DateInput', () => {
        Set.dateInputWithError()
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.errorMsg()).toBeInTheDocument()
        expect(form.Get.errorMsg()!.textContent).toBe('*Date is required')
    })

    it('should show error message on SearchInput', () => {
        Set.searchInputWithError()
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.errorMsg()).toBeInTheDocument()
        expect(form.Get.errorMsg()!.textContent).toBe('*Selection required')
    })

    it('should show error message on Checkbox', () => {
        Set.checkboxWithError()
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.errorMsg()).toBeInTheDocument()
        expect(form.Get.errorMsg()!.textContent).toBe('*You must agree')
    })

    it('should show error message on RadioGroup', () => {
        Set.radioGroupWithError()
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.errorMsg()).toBeInTheDocument()
        expect(form.Get.errorMsg()!.textContent).toBe('*Please select an option')
    })

    it('should not show error when there is none', () => {
        Set.input()
        const form = Test.Form(FORM_LABEL)
        expect(form.Has.errorMsg()).toBe(false)
    })
})
