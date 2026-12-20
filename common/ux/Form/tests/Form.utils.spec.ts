import { FormUtils } from '../Form.utils'

const { isCountText, toCount } = FormUtils

describe('FormUtils', () => {
    describe('isCountText', () => {
        it.each(['', '0', '7', '100'])('should accept %s', (text) =>
            expect(isCountText(text)).toBe(true),
        )

        it.each(['a', '1.5', '-1', '1e3'])('should refuse %s', (text) =>
            expect(isCountText(text)).toBe(false),
        )

        it('should refuse a count below the minimum', () => expect(isCountText('2', 3)).toBe(false))

        it('should accept a count at the minimum', () => expect(isCountText('3', 3, 5)).toBe(true))

        it('should refuse a count above the maximum', () =>
            expect(isCountText('6', 3, 5)).toBe(false))
    })

    describe('toCount', () => {
        it('should read a typed count', () => expect(toCount('42')).toBe(42))

        it('should read an empty field as undefined', () => expect(toCount('')).toBeUndefined())
    })
})
