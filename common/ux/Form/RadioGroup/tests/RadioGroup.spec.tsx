import { screen } from '@testing-library/react'
import { RadioGroupTestUtils } from './RadioGroup.spec.utils'
import { Accessor } from '../../../Test'

const { Set } = RadioGroupTestUtils

describe('RadioGroup', () => {
    it('should render its label', () => {
        Set.radioGroup()
        expect(screen.getByText('Plan')).toBeInTheDocument()
    })

    it('should expose a radiogroup named by its label', () => {
        Set.radioGroup()
        expect(screen.getByRole('radiogroup', { name: 'Plan' })).toBeInTheDocument()
    })

    it('should render its radios', () => {
        Set.radioGroup()
        expect(screen.getAllByRole('radio')).toHaveLength(2)
    })

    it('should show the error message', () => {
        Set.radioGroup({ error: 'Please select an option' })
        expect(screen.getByRole('alert')).toHaveTextContent('*Please select an option')
    })

    it('should keep the error outside the group box', () => {
        Set.radioGroup({ error: 'Please select an option' })
        const group = screen.getByRole('radiogroup', { name: 'Plan' })
        expect(group).not.toContainElement(screen.getByRole('alert'))
    })

    it('should not show an error when there is none', () => {
        Set.radioGroup()
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })

    it('should swap its icon for the guidance on click and close it again', async () => {
        Set.radioGroup({ info: 'Admins change settings.' })
        await Accessor.user.click(screen.getByRole('button', { name: 'More information' }))
        expect(screen.getByRole('note')).toHaveTextContent('Admins change settings.')
        expect(screen.queryByRole('button', { name: 'More information' })).not.toBeInTheDocument()
        await Accessor.user.click(screen.getByRole('button', { name: 'Close' }))
        expect(screen.queryByRole('note')).not.toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })
})
