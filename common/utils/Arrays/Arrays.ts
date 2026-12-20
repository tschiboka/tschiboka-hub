import { append } from './append'
import { chunk } from './chunk'
import { generate } from './generate'
import { getRandom } from './getRandom'
import { getUnique } from './getUnique'
import { removeAt } from './removeAt'
import { shuffleArray } from './shuffleArray'
import { updateAt } from './updateAt'

/**
 * The array helpers, in one place: adding, changing and dropping by index, shuffling, generating,
 * picking, deduplicating and chunking.
 *
 * @example
 * Arrays.chunk([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]
 */
export const Arrays = {
    append,
    removeAt,
    updateAt,
    shuffleArray,
    generate,
    getRandom,
    getUnique,
    chunk,
}
