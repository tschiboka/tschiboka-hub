import { render, screen } from '@testing-library/react'
import { Info, InfoNote } from '..'
import { Accessor } from '../../Test'

describe('Info', () => {
    it('should show an icon button named for the reader', () => {
        render(<Info isOpen={false} controls="note" onToggle={vi.fn()} />)
        expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
    })

    it('should take its own label when given one', () => {
        render(
            <Info isOpen={false} controls="note" onToggle={vi.fn()} ariaLabel="About max users" />,
        )
        expect(screen.getByRole('button', { name: 'About max users' })).toBeInTheDocument()
    })

    it('should say whether the guidance is open', () => {
        render(<Info isOpen controls="note" onToggle={vi.fn()} />)
        expect(screen.getByRole('button', { name: 'More information' })).toHaveAttribute(
            'aria-expanded',
            'true',
        )
    })

    it('should point at the line it controls', () => {
        render(<Info isOpen={false} controls="note-id" onToggle={vi.fn()} />)
        expect(screen.getByRole('button', { name: 'More information' })).toHaveAttribute(
            'aria-controls',
            'note-id',
        )
    })

    it('should call the toggle when pressed', async () => {
        const onToggle = vi.fn()
        render(<Info isOpen={false} controls="note" onToggle={onToggle} />)
        await Accessor.user.click(screen.getByRole('button', { name: 'More information' }))
        expect(onToggle).toHaveBeenCalledOnce()
    })
})

describe('InfoNote', () => {
    it('should show the guidance it is given', () => {
        render(<InfoNote id="note" text="Between 1 and 10000 users." />)
        expect(screen.getByRole('note')).toHaveTextContent('Between 1 and 10000 users.')
    })

    it('should carry the id the icon controls', () => {
        render(<InfoNote id="note-id" text="Between 1 and 10000 users." />)
        expect(screen.getByRole('note')).toHaveAttribute('id', 'note-id')
    })

    it('should show no close control without a handler', () => {
        render(<InfoNote id="note" text="Between 1 and 10000 users." />)
        expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument()
    })

    it('should close the line when its close control is pressed', async () => {
        const onClose = vi.fn()
        render(<InfoNote id="note" text="Between 1 and 10000 users." onClose={onClose} />)
        await Accessor.user.click(screen.getByRole('button', { name: 'Close' }))
        expect(onClose).toHaveBeenCalledOnce()
    })
})
