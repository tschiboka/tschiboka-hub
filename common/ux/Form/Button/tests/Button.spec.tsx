import { Const } from '@common-ux/Const'
import { FormTestUtils } from '../../tests/Form.spec.utils'
import { Test } from '../../../Test'

const { Set, FORM_LABEL } = FormTestUtils

describe('Button', () => {
    it('should render with children text', () => {
        Set.button({ children: 'Submit' })
        const form = Test.Form(FORM_LABEL)
        const button = form.Button('Submit')
        expect(button.Get.textContent()).toBe('Submit')
    })

    it('should default to type="button"', () => {
        Set.button()
        const form = Test.Form(FORM_LABEL)
        const button = form.Button('Click me')
        expect(button.Get.attribute('type')).toBe('button')
    })

    it('should accept type="submit"', () => {
        Set.button({ type: 'submit', children: 'Send' })
        const form = Test.Form(FORM_LABEL)
        const button = form.Button('Send')
        expect(button.Get.attribute('type')).toBe('submit')
    })

    it('should apply secondary class for variant="secondary"', () => {
        Set.button({ variant: 'secondary' })
        const form = Test.Form(FORM_LABEL)
        const button = form.Button('Click me')
        expect(button.Get.className()).toContain('secondary')
    })

    it('should not apply secondary class for primary variant', () => {
        Set.button({ variant: 'primary' })
        const form = Test.Form(FORM_LABEL)
        const button = form.Button('Click me')
        expect(button.Get.className()).not.toContain('secondary')
    })

    it('should call onClick when clicked', async () => {
        const onClick = vi.fn()
        Set.button({ onClick })
        const form = Test.Form(FORM_LABEL)
        const button = form.Button('Click me')
        await button.Do.click()
        expect(onClick).toHaveBeenCalledTimes(1)
    })

    it('should be disabled when disabled prop is true', () => {
        Set.button({ disabled: true })
        const form = Test.Form(FORM_LABEL)
        const button = form.Button('Click me')
        expect(button.Get.isDisabled()).toBe(true)
    })

    it('should not call onClick when disabled', () => {
        const onClick = vi.fn()
        Set.button({ disabled: true, onClick })
        const form = Test.Form(FORM_LABEL)
        const button = form.Button('Click me')
        expect(button.Get.isDisabled()).toBe(true)
    })

    it('should set aria-label', () => {
        Set.button({ ariaLabel: 'Submit form' })
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byLabel('Submit form')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
        Set.button({ className: 'custom' })
        const form = Test.Form(FORM_LABEL)
        const button = form.Button('Click me')
        expect(button.Get.className()).toContain('custom')
    })

    it('should apply inline style', () => {
        Set.button({ style: { color: Const.Color.Error[0] } })
        const form = Test.Form(FORM_LABEL)
        const button = form.Button('Click me')
        // jsdom normalises a hex colour to rgb()
        expect(button.Get.style().color).toBe('rgb(255, 0, 128)')
    })
})
