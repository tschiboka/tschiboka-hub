import { screen } from '@testing-library/react'
import { FormTestUtils } from '../../tests/Form.spec.utils'
import { Test } from '../../../Test'

const { Set, FORM_LABEL } = FormTestUtils

describe('RadioButton', () => {
    it('should render two radio buttons', () => {
        Set.radioButton()
        expect(screen.getAllByRole('radio')).toHaveLength(2)
    })

    it('should have the first option checked by default', () => {
        Set.radioButton()
        const form = Test.Form(FORM_LABEL)
        const radioA = form.Radio('Option A')
        const radioB = form.Radio('Option B')
        expect(radioA.Get.isChecked()).toBe(true)
        expect(radioB.Get.isChecked()).toBe(false)
    })

    it('should call onChange when selected', async () => {
        const onChange = vi.fn()
        Set.radioButton({ onChange })
        const form = Test.Form(FORM_LABEL)
        const radioB = form.Radio('Option B')
        await radioB.Do.select()
        expect(onChange).toHaveBeenCalled()
    })

    it('should update checked state when clicked', async () => {
        Set.radioButton()
        const form = Test.Form(FORM_LABEL)
        const radioB = form.Radio('Option B')
        await radioB.Do.select()
        expect(radioB.Get.isChecked()).toBe(true)
    })
})
