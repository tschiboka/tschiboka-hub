import { renderHook, act } from '@testing-library/react'
import { FormHooksTestUtils } from './Form.hooks.spec.utils'
import { FormHooks } from '../Form.hooks'

const { useCountDraft } = FormHooks
const { makeInput } = FormHooksTestUtils

describe('useCountDraft', () => {
    it('should show a count as text', () => {
        const { result } = renderHook(() => useCountDraft({ value: 42, onChange: vi.fn() }))
        expect(result.current.shown).toBe('42')
    })

    it('should show nothing for a zero count', () => {
        const { result } = renderHook(() => useCountDraft({ value: 0, onChange: vi.fn() }))
        expect(result.current.shown).toBe('')
    })

    it('should keep the count before any text is typed', () => {
        const { result } = renderHook(() => useCountDraft({ value: 7, onChange: vi.fn() }))
        expect(result.current.current).toBe(7)
    })

    it('should accept text inside the bounds and hand over its count', () => {
        const onChange = vi.fn()
        const { result } = renderHook(() => useCountDraft({ value: 0, onChange, min: 1, max: 10 }))
        act(() => result.current.handleChange(makeInput('5')))
        expect(result.current.shown).toBe('5')
        expect(result.current.current).toBe(5)
        expect(onChange).toHaveBeenCalledWith(5)
    })

    it('should ignore text above the maximum', () => {
        const onChange = vi.fn()
        const { result } = renderHook(() => useCountDraft({ value: 0, onChange, min: 1, max: 10 }))
        act(() => result.current.handleChange(makeInput('99')))
        expect(result.current.shown).toBe('')
        expect(onChange).not.toHaveBeenCalled()
    })

    it('should ignore text that is not a count', () => {
        const onChange = vi.fn()
        const { result } = renderHook(() => useCountDraft({ value: 0, onChange }))
        act(() => result.current.handleChange(makeInput('a')))
        expect(onChange).not.toHaveBeenCalled()
    })

    it('should drop the typed text back to the count on reset', () => {
        const { result } = renderHook(() => useCountDraft({ value: 0, onChange: vi.fn() }))
        act(() => result.current.handleChange(makeInput('5')))
        act(() => result.current.resetDraft())
        expect(result.current.shown).toBe('')
    })
})
