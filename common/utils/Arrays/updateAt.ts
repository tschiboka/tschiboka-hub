/**
 * A copy of the list with the item at the index swapped for another.
 *
 * @param items - the list to copy.
 * @param index - the position to change.
 * @param item - what stands there instead.
 * @returns a new list, unchanged where the index is outside the list.
 * @example
 * updateAt(['a', 'b', 'c'], 1, 'x') // ['a', 'x', 'c']
 */
export const updateAt = <T>(items: readonly T[], index: number, item: T): T[] =>
    items.map((current, position) => (position === index ? item : current))
