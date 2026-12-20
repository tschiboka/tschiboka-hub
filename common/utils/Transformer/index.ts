import { Create } from './Create'
import { Resource } from './Resource'

/**
 * The transformers, grouped by what they produce: `Resource` shapes stored documents for the
 * wire, and `Create` declares a feature's transforms under the four categories — `Resource`,
 * `Form`, `View` and `Request`. The key names the output, the leaf names the conversion.
 *
 * @example
 * Transformer.Resource.toResource<CategoryResource>(category)
 */
export const Transformer = { Resource, Create }

export type { TransformerRequestLeaf, TransformerShape } from './Create.types'
export type { SerializableDocument } from './Resource.types'
