import { Const } from '@common-ux/Const'
import { FormTestUtils } from '../../tests/Form.spec.utils'
import { Test, Accessor } from '../../../Test'

const { Set, FORM_LABEL } = FormTestUtils

describe('Label', () => {
    it('should render with children text', () => {
        Set.label({ for: 'name', children: 'Name' })
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byText('Name')).toBeInTheDocument()
    })

    it('should set htmlFor attribute', () => {
        Set.label({ for: 'email', children: 'Email' })
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byText('Email')).toHaveAttribute('for', 'email')
    })

    it('should apply the default form-label class', () => {
        Set.label({ for: 'name', children: 'Name' })
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byText('Name')).toHaveClass('form-label')
    })

    it('should append custom className', () => {
        Set.label({ for: 'name', className: 'custom', children: 'Name' })
        const form = Test.Form(FORM_LABEL)
        const label = form.Get.byText('Name')
        expect(label).toHaveClass('form-label')
        expect(label).toHaveClass('custom')
    })

    it('should mark the label required when asked', () => {
        Set.label({ for: 'name', children: 'Name', required: true })
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byText('Name')).toHaveClass('field-required')
    })

    it('should show the info icon when given guidance', () => {
        Set.label({ for: 'name', children: 'Name', info: 'Shown on the profile.' })
        expect(Test.Form(FORM_LABEL).Get.byLabel('More information')).toBeInTheDocument()
    })

    it('should swap its icon for the guidance on click and close it again', async () => {
        Set.label({ for: 'name', children: 'Name', info: 'Shown on the profile.' })
        const form = Test.Form(FORM_LABEL)
        await Accessor.user.click(form.Button('More information').node)
        expect(form.Get.byText('Shown on the profile.')).toBeInTheDocument()
        expect(form.Has.byLabel('More information')).toBe(false)
        await Accessor.user.click(form.Button('Close').node)
        expect(form.Has.byText('Shown on the profile.')).toBe(false)
        expect(form.Has.byLabel('More information')).toBe(true)
    })

    it('should set aria-label', () => {
        Set.label({ for: 'name', ariaLabel: 'Name field label', children: 'Name' })
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byLabel('Name field label')).toBeInTheDocument()
    })

    it('should apply inline style', () => {
        Set.label({ for: 'name', style: { color: Const.Color.Error[0] }, children: 'Name' })
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byText('Name')).toHaveStyle({ color: Const.Color.Error[0] })
    })

    it('should render without children', () => {
        const { container } = Set.label({ for: 'empty' })
        const label = container.querySelector('label')
        expect(label).toBeInTheDocument()
        expect(label).toHaveAttribute('for', 'empty')
        expect(label?.textContent).toBe('')
    })
})
