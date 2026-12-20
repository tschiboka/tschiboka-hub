import { isDefined } from '../Predicate'

/**
 * Holds a number inside the bounds it is given, applying only the bounds that are set.
 *
 * @param value - the number to hold.
 * @param min - the smallest value allowed, where the caller sets one.
 * @param max - the largest value allowed, where the caller sets one.
 * @returns the value, or the bound it crossed.
 * @example
 * Numbers.keepWithin(12, 1, 10) // 10
 */
export const keepWithin = (value: number, min?: number, max?: number): number => {
    const atLeastMin = isDefined(min) ? Math.max(min, value) : value
    return isDefined(max) ? Math.min(max, atLeastMin) : atLeastMin
}
