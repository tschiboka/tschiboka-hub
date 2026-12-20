import { FormTestUtils } from '../../tests/Form.spec.utils'
import { Test, Accessor } from '../../../Test'

const { Set, FORM_LABEL } = FormTestUtils

describe('Fieldset', () => {
    it('should render children', () => {
        Set.fieldset()
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byText('content')).toBeInTheDocument()
    })

    it('should show the info icon beside its legend', () => {
        Set.fieldset({ label: 'Users', info: 'Who may join.' })
        expect(Test.Form(FORM_LABEL).Get.byLabel('More information')).toBeInTheDocument()
    })

    it('should swap its icon for the guidance on click and close it again', async () => {
        Set.fieldset({ label: 'Users', info: 'Who may join.' })
        const form = Test.Form(FORM_LABEL)
        await Accessor.user.click(form.Button('More information').node)
        expect(form.Get.byText('Who may join.')).toBeInTheDocument()
        expect(form.Has.byLabel('More information')).toBe(false)
        await Accessor.user.click(form.Button('Close').node)
        expect(form.Has.byText('Who may join.')).toBe(false)
        expect(form.Has.byLabel('More information')).toBe(true)
    })

    it('should render its label as a legend', () => {
        const { container } = Set.fieldset({ label: 'Users' })
        expect(container.querySelector('legend')).toHaveTextContent('Users')
    })

    it('should render a fieldset element', () => {
        const { container } = Set.fieldset()
        expect(container.querySelector('fieldset')).toBeInTheDocument()
    })

    it('should set aria-label', () => {
        Set.fieldset({ ariaLabel: 'Email field' })
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byLabel('Email field')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
        const { container } = Set.fieldset({ className: 'custom' })
        expect(container.querySelector('fieldset')).toHaveClass('custom')
    })

    it('should apply inline style', () => {
        const { container } = Set.fieldset({ style: { padding: '2rem' } })
        const fieldset = container.querySelector('fieldset') as HTMLElement
        expect(fieldset.style.padding).toBe('2rem')
    })
})
