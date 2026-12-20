import { DurationConstants } from './Duration.constants'
import { FormUtils } from '../Form.utils'
import type { DurationParts, DurationUnit } from './Duration.types'

/**
 * The allowed units in canonical order, largest first.
 *
 * @param units - the units the caller allows.
 * @returns those units, in the order the counts split and show in.
 */
function getOrderedUnits(units: DurationUnit[]): DurationUnit[] {
    return DurationConstants.unitOrder.filter((unit) => units.includes(unit))
}

/**
 * Splits a total into one count per allowed unit, taking the largest units first.
 *
 * @param ms - the total in milliseconds.
 * @param units - the units the caller allows.
 * @returns the count each unit carries.
 */
function getParts(ms: number, units: DurationUnit[]): DurationParts {
    return getOrderedUnits(units).reduce(
        (state, unit) => {
            const count = Math.floor(state.remaining / DurationConstants.unitMs[unit])
            return {
                remaining: state.remaining - count * DurationConstants.unitMs[unit],
                parts: { ...state.parts, [unit]: count },
            }
        },
        { remaining: Math.max(0, ms), parts: DurationConstants.emptyParts },
    ).parts
}

/**
 * Adds the unit counts into the total the form stores.
 *
 * @param parts - the count each unit carries.
 * @returns the total in milliseconds.
 */
function getTotalMs(parts: DurationParts): number {
    return DurationConstants.unitOrder.reduce(
        (total, unit) => total + parts[unit] * DurationConstants.unitMs[unit],
        0,
    )
}

/**
 * Whether the text is a count its unit accepts: empty, or digits no higher than the maximum.
 *
 * @param value - the text typed for the unit.
 * @param max - the largest count the unit allows.
 * @returns true when the text may stand as that unit's count.
 */
function isCountText(value: string, max: number): boolean {
    return FormUtils.isCountText(value, 0, max)
}

/**
 * The count the text stands for.
 *
 * @param value - the text typed for the unit.
 * @returns the count it names, zero when empty.
 */
function toCount(value: string): number {
    return FormUtils.toCount(value) ?? 0
}

export const DurationUtils = { getOrderedUnits, getParts, getTotalMs, isCountText, toCount }
