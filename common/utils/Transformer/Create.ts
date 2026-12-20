import type { TransformerShape } from './Create.types'

/**
 * Declares a feature's transforms under the four categories: `Resource`, `Form`, `View` and
 * `Request`. The key names the output, the leaf names the conversion.
 *
 * @template T - the declared transforms, kept exactly as written.
 * @param shape - the feature's transforms, grouped by category.
 * @returns the same transforms, typed.
 */
export const Create = <T extends TransformerShape>(shape: T): T => shape
