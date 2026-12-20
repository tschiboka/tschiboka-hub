import { FormTestUtils } from '../../tests/Form.spec.utils'
import { Test, Accessor } from '../../../Test'

const { Set, FORM_LABEL } = FormTestUtils

describe('Checkbox', () => {
    it('should render an unchecked checkbox', () => {
        Set.checkbox()
        const form = Test.Form(FORM_LABEL)
        const checkbox = form.Checkbox('Accept terms')
        expect(checkbox.Get.isChecked()).toBe(false)
    })

    it('should render with a label', () => {
        Set.checkbox()
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byText('Accept terms')).toBeInTheDocument()
    })

    it('should toggle checked state when clicked', async () => {
        Set.checkbox()
        const form = Test.Form(FORM_LABEL)
        const checkbox = form.Checkbox('Accept terms')
        await checkbox.Do.toggle()
        expect(checkbox.Get.isChecked()).toBe(true)
    })

    it('should call onChange with true when checked', async () => {
        const onChange = vi.fn()
        Set.checkbox({ onChange })
        const form = Test.Form(FORM_LABEL)
        const checkbox = form.Checkbox('Accept terms')
        await checkbox.Do.toggle()
        expect(onChange).toHaveBeenCalledWith(true)
    })

    it('should call onChange with false when unchecked', async () => {
        const onChange = vi.fn()
        Set.checkbox({ onChange })
        const form = Test.Form(FORM_LABEL)
        const checkbox = form.Checkbox('Accept terms')
        await checkbox.Do.toggle()
        await checkbox.Do.toggle()
        expect(onChange).toHaveBeenLastCalledWith(false)
    })

    it('should swap its icon for the guidance on click and close it again', async () => {
        Set.checkbox({ info: 'Shown on the dashboard.' })
        const form = Test.Form(FORM_LABEL)
        await Accessor.user.click(form.Button('More information').node)
        expect(form.Get.byText('Shown on the dashboard.')).toBeInTheDocument()
        expect(form.Has.byLabel('More information')).toBe(false)
        await Accessor.user.click(form.Button('Close').node)
        expect(form.Has.byText('Shown on the dashboard.')).toBe(false)
        expect(form.Has.byLabel('More information')).toBe(true)
    })
})
