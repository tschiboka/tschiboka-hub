/**
 * A copy of the list without the item at the index.
 *
 * @param items - the list to copy.
 * @param index - the position to drop.
 * @returns a new list, the same items where the index is outside the list.
 * @example
 * removeAt(['a', 'b', 'c'], 1) // ['a', 'c']
 */
export const removeAt = <T>(items: readonly T[], index: number): T[] =>
    items.filter((_, position) => position !== index)
