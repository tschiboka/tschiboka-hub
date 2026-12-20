import { Transformer } from '@common-utils'
import { CategoryResource } from '@api/app'
import { SearchInputOption } from '@common-ux'
import { Icons } from './components'

/**
 * The categories as the options the parent picker searches.
 *
 * @param categories - the categories the API returned.
 * @returns one option per category.
 */
const toOptions = (categories: CategoryResource[]): SearchInputOption[] =>
    categories.map((c) => ({
        label: c.name,
        value: c._id,
        icon: Icons[c.icon],
        iconColor: c.color,
    }))

export const CategoriesTransformers = Transformer.Create({
    View: { toOptions },
})
