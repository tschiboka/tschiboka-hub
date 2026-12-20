import { isDefined, Numbers, Regexp } from '@common-utils'
import type { Optional } from '@common-utils'

/**
 * Whether the text is a count the bounds accept: empty, or digits inside the range.
 *
 * @param value - the text typed into the field.
 * @param min - the smallest count allowed, where the field sets one.
 * @param max - the largest count allowed, where the field sets one.
 * @returns true when the text may stand as the count.
 */
function isCountText(value: string, min?: number, max?: number): boolean {
    if (value === '') return true
    if (!Regexp.Digits.test(value)) return false
    const count = Numbers.Optional.toNumber(value)

    return (
        isDefined(count) && (!isDefined(min) || count >= min) && (!isDefined(max) || count <= max)
    )
}

/**
 * The count the text stands for.
 *
 * @param value - the text typed into the field.
 * @returns the count, or undefined when the field is left empty.
 */
function toCount(value: string): Optional<number> {
    return value === '' ? undefined : Numbers.Optional.toNumber(value)
}

export const FormUtils = { isCountText, toCount }
