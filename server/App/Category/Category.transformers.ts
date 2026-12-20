import { Transformer } from '@common-utils'
import type { CategoryResource } from '@api/app'
import type { ICategory } from './Category.types'

/**
 * Maps a stored category document to the resource the wire carries.
 *
 * @param doc - the stored category document.
 */
const toCategory = (doc: ICategory): CategoryResource =>
    Transformer.Resource.toResource<CategoryResource>(doc)

export const CategoryTransformers = Transformer.Create({
    Resource: { toCategory },
})
