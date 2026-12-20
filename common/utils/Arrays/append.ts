/**
 * A copy of the list with one item added to its end.
 *
 * @param items - the list to copy.
 * @param item - what to add.
 * @returns a new list holding the item last.
 * @example
 * append(['a'], 'b') // ['a', 'b']
 */
export const append = <T>(items: readonly T[], item: T): T[] => [...items, item]
