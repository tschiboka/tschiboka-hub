import { screen } from '@testing-library/react'
import { FormTestUtils } from '../../tests/Form.spec.utils'
import { Test } from '../../../Test'

const { Set, FORM_LABEL } = FormTestUtils

describe('ButtonGroup', () => {
    it('should render children buttons', () => {
        Set.buttonGroup()
        expect(screen.getAllByRole('button')).toHaveLength(2)
    })

    it('should have the button-group class', () => {
        const { container } = Set.buttonGroup()
        expect(container.querySelector('.button-group')).toBeInTheDocument()
    })

    it('should set aria-label', () => {
        Set.buttonGroup({ ariaLabel: 'Form actions' })
        const form = Test.Form(FORM_LABEL)
        expect(form.Get.byLabel('Form actions')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
        const { container } = Set.buttonGroup({ className: 'custom' })
        const group = container.querySelector('.button-group')
        expect(group).toHaveClass('button-group')
        expect(group).toHaveClass('custom')
    })

    it('should apply inline style', () => {
        const { container } = Set.buttonGroup({ style: { gap: '2rem' } })

        expect(container.querySelector('.button-group')).toHaveAttribute('style', 'gap: 2rem;')
    })
})
