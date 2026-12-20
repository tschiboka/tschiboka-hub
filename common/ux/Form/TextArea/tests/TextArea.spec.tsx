import { screen } from '@testing-library/react'
import { FormTestUtils } from '../../tests/Form.spec.utils'
import { Test } from '../../../Test'

const { Set, FORM_LABEL } = FormTestUtils

describe('TextArea', () => {
    it('should render a textarea', () => {
        Set.textArea({ placeholder: 'Enter description' })
        expect(screen.getByPlaceholderText('Enter description')).toBeInTheDocument()
    })

    it('should accept user input', async () => {
        Set.textArea()
        const form = Test.Form(FORM_LABEL)
        const textarea = form.Input('Description')
        await textarea.Do.type('test content')
        expect(textarea.Get.value()).toBe('test content')
    })

    it('should show character count when maxLength is set', async () => {
        Set.textArea({ maxLength: 255 })
        const form = Test.Form(FORM_LABEL)
        const textarea = form.Input('Description')
        await textarea.Do.type('hello')
        expect(form.Get.byText('5')).toBeInTheDocument()
        expect(form.Get.byText(/of 255 chars/)).toBeInTheDocument()
    })

    it('should not show character count when maxLength is not set', () => {
        Set.textArea()
        const form = Test.Form(FORM_LABEL)
        expect(form.Has.byText(/characters/)).toBe(false)
    })

    it('should render with custom rows', () => {
        Set.textArea({ rows: 5 })
        const form = Test.Form(FORM_LABEL)
        const textarea = form.Input('Description')
        expect(textarea.Get.attribute('rows')).toBe('5')
    })

    it('should default to 3 rows', () => {
        Set.textArea()
        const form = Test.Form(FORM_LABEL)
        const textarea = form.Input('Description')
        expect(textarea.Get.attribute('rows')).toBe('3')
    })
})
