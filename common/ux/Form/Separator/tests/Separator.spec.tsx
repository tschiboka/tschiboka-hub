import { render } from '@testing-library/react'
import { Separator } from '../Separator'

describe('Separator', () =>
    it('should draw a thin rule with its own class', () => {
        const { container } = render(<Separator />)
        const rule = container.firstElementChild

        expect(rule?.tagName).toBe('HR')
        expect(rule).toHaveClass('form-separator')
    }))
