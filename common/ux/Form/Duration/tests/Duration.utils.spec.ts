import { DurationUtils } from '..'
import { DurationConstants } from '../Duration.constants'

const { getOrderedUnits, getParts, getTotalMs, isCountText, toCount } = DurationUtils
const { year, month, week, day, hour, minute, second } = DurationConstants.unitMs

describe('Duration.utils', () => {
    describe('getOrderedUnits', () => {
        it('should keep the allowed units in canonical order', () =>
            expect(getOrderedUnits(['minute', 'day', 'hour'])).toEqual(['day', 'hour', 'minute']))

        it('should drop a unit the caller does not allow', () =>
            expect(getOrderedUnits(['minute'])).toEqual(['minute']))

        it('should return nothing when no unit is allowed', () =>
            expect(getOrderedUnits([])).toEqual([]))
    })

    describe('getParts', () => {
        it('should split into the largest allowed units first', () =>
            expect(getParts(day + hour + minute, ['day', 'hour', 'minute'])).toMatchObject({
                day: 1,
                hour: 1,
                minute: 1,
            }))

        it('should leave a disallowed unit at zero', () =>
            expect(getParts(day, ['hour', 'minute'])).toMatchObject({
                day: 0,
                hour: 24,
                minute: 0,
            }))

        it('should return zero counts for no time', () =>
            expect(getParts(0, ['hour', 'minute'])).toMatchObject({ hour: 0, minute: 0 }))

        it('should treat a negative total as no time', () =>
            expect(getParts(-hour, ['hour', 'minute'])).toMatchObject({ hour: 0, minute: 0 }))

        it('should split year, month, week and millisecond', () =>
            expect(
                getParts(year + month + week + second + 500, DurationConstants.unitOrder),
            ).toMatchObject({ year: 1, month: 1, week: 1, second: 1, millisecond: 500 }))

        it('should split the same total whatever order the units come in', () =>
            expect(getParts(day + hour, ['hour', 'day'])).toEqual(
                getParts(day + hour, ['day', 'hour']),
            ))

        it('should round trip a total through the split', () => {
            const total = year + month + week + day + hour + minute + second + 500
            expect(getTotalMs(getParts(total, DurationConstants.unitOrder))).toBe(total)
        })
    })

    describe('isCountText', () => {
        it('should accept an empty text', () => expect(isCountText('', 59)).toBe(true))

        it('should accept a count at the ceiling', () => expect(isCountText('59', 59)).toBe(true))

        it('should reject a count above the ceiling', () =>
            expect(isCountText('60', 59)).toBe(false))

        it('should reject a negative count', () => expect(isCountText('-1', 59)).toBe(false))

        it('should reject letters', () => expect(isCountText('1a', 59)).toBe(false))

        it('should reject a decimal', () => expect(isCountText('1.5', 59)).toBe(false))

        it('should accept leading zeros within the ceiling', () =>
            expect(isCountText('059', 59)).toBe(true))

        it('should reject surrounding whitespace', () => expect(isCountText(' 5', 59)).toBe(false))

        it('should reject exponent notation', () => expect(isCountText('1e2', 59)).toBe(false))
    })

    describe('toCount', () => {
        it('should read the typed digits as a number', () => expect(toCount('42')).toBe(42))

        it('should read leading zeros as their value', () => expect(toCount('05')).toBe(5))

        it('should read an empty text as zero', () => expect(toCount('')).toBe(0))
    })

    describe('getTotalMs', () => {
        it('should add the counts into one total', () =>
            expect(
                getTotalMs({
                    year: 0,
                    month: 0,
                    week: 0,
                    day: 1,
                    hour: 2,
                    minute: 3,
                    second: 0,
                    millisecond: 0,
                }),
            ).toBe(day + hour * 2 + minute * 3))

        it('should return zero when every count is zero', () =>
            expect(
                getTotalMs({
                    year: 0,
                    month: 0,
                    week: 0,
                    day: 0,
                    hour: 0,
                    minute: 0,
                    second: 0,
                    millisecond: 0,
                }),
            ).toBe(0))
    })
})
