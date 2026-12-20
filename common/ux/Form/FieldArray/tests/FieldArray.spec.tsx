import { screen } from '@testing-library/react'
import { FieldArrayTestUtils } from './FieldArray.spec.utils'
import { Accessor } from '../../../Test'

const { Set, getInput, getButton } = FieldArrayTestUtils

describe('FieldArray', () => {
    it('should offer one empty row with a dead add button and no items', () => {
        Set.fieldArray({ placeholder: 'New feature' })
        expect(getInput('New Features').Get.value()).toBe('')
        expect(getInput('New Features').Get.attribute('placeholder')).toBe('New feature')
        expect(getButton('Add Features').Get.isDisabled()).toBe(true)
    })

    it('should hold both rows to the given maximum length', () => {
        Set.fieldArray({ initial: ['alpha'], maxLength: 20 })
        expect(getInput('Features 1').Get.attribute('maxlength')).toBe('20')
        expect(getInput('New Features').Get.attribute('maxlength')).toBe('20')
    })

    it('should draw one row per item', () => {
        Set.fieldArray({ initial: ['alpha', 'beta'] })
        expect(getInput('Features 1').Get.value()).toBe('alpha')
        expect(getInput('Features 2').Get.value()).toBe('beta')
    })

    it('should append the typed name as an item', async () => {
        Set.fieldArray()
        await getInput('New Features').Do.clearAndType('gamma')
        await getButton('Add Features').Do.click()
        expect(screen.getByTestId('total').textContent).toBe('gamma')
        expect(getInput('New Features').Get.value()).toBe('')
    })

    it('should append on Enter', async () => {
        Set.fieldArray()
        await getInput('New Features').Do.type('gamma{Enter}')
        expect(screen.getByTestId('total').textContent).toBe('gamma')
    })

    it('should keep the add button dead for a name of spaces only', async () => {
        Set.fieldArray()
        await getInput('New Features').Do.clearAndType('   ')
        expect(getButton('Add Features').Get.isDisabled()).toBe(true)
    })

    it('should trim the typed name before adding it', async () => {
        Set.fieldArray()
        await getInput('New Features').Do.clearAndType('  gamma  ')
        await getButton('Add Features').Do.click()
        expect(screen.getByTestId('total').textContent).toBe('gamma')
    })

    it('should keep the earlier items when a name is appended', async () => {
        Set.fieldArray({ initial: ['alpha'] })
        await getInput('New Features').Do.clearAndType('gamma')
        await getButton('Add Features').Do.click()
        expect(screen.getByTestId('total').textContent).toBe('alpha,gamma')
        expect(getInput('Features 1').Get.value()).toBe('alpha')
        expect(getInput('Features 2').Get.value()).toBe('gamma')
    })

    it('should leave the items alone while the new row is being typed', async () => {
        Set.fieldArray({ initial: ['alpha'] })
        await getInput('New Features').Do.clearAndType('gamma')
        expect(screen.getByTestId('total').textContent).toBe('alpha')
    })

    it('should add nothing on Enter while the new row is empty', async () => {
        Set.fieldArray()
        await getInput('New Features').Do.type('{Enter}')
        expect(screen.getByTestId('total').textContent).toBe('')
    })

    it('should keep the trailing row after the last item is removed', async () => {
        Set.fieldArray({ initial: ['alpha'] })
        await getButton('Remove Features 1').Do.click()
        expect(screen.getByTestId('total').textContent).toBe('')
        expect(getInput('New Features').Get.value()).toBe('')
    })

    it('should show names that repeat as separate rows', () => {
        Set.fieldArray({ initial: ['alpha', 'alpha'] })
        expect(getInput('Features 1').Get.value()).toBe('alpha')
        expect(getInput('Features 2').Get.value()).toBe('alpha')
    })

    it('should cope with a form that carries no value yet', async () => {
        Set.fieldArray({ withoutDefault: true })
        expect(getInput('New Features').Get.value()).toBe('')
        await getInput('New Features').Do.clearAndType('gamma')
        await getButton('Add Features').Do.click()
        expect(screen.getByTestId('total').textContent).toBe('gamma')
    })

    it('should edit an existing item in place', async () => {
        Set.fieldArray({ initial: ['alpha'] })
        await getInput('Features 1').Do.clearAndType('beta')
        expect(screen.getByTestId('total').textContent).toBe('beta')
    })

    it('should remove an item from its row', async () => {
        Set.fieldArray({ initial: ['alpha', 'beta'] })
        await getButton('Remove Features 1').Do.click()
        expect(screen.getByTestId('total').textContent).toBe('beta')
        expect(getInput('Features 1').Get.value()).toBe('beta')
    })

    it('should show the info icon when given guidance', () => {
        Set.fieldArray({ info: 'Each name is 5 to 20 characters.' })
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should swap its icon for the guidance on click and close it again', async () => {
        Set.fieldArray({ info: 'Each name is 5 to 20 characters.' })
        await Accessor.user.click(screen.getByRole('button', { name: 'More information' }))
        expect(screen.getByRole('note')).toHaveTextContent('Each name is 5 to 20 characters.')
        expect(screen.queryByRole('button', { name: 'More information' })).not.toBeInTheDocument()
        await Accessor.user.click(screen.getByRole('button', { name: 'Close' }))
        expect(screen.queryByRole('note')).not.toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should mark its label required when asked', () => {
        Set.fieldArray({ required: true })
        expect(screen.getByText('Features')).toHaveClass('field-required')
    })

    it('should show the error the field carries', () => {
        Set.fieldArray({ error: 'Bad list' })
        expect(screen.getByRole('alert')).toHaveTextContent('Bad list')
    })

    it('should disable every control when asked', () => {
        Set.fieldArray({ initial: ['alpha'], disabled: true })
        expect(getInput('Features 1').node).toBeDisabled()
        expect(getButton('Remove Features 1').Get.isDisabled()).toBe(true)
        expect(getInput('New Features').node).toBeDisabled()
        expect(getButton('Add Features').Get.isDisabled()).toBe(true)
    })
})
