import { Transformer } from '@common-utils'
import type { LogResource } from '@api/app'
import type { ILog } from './Log.types'

/**
 * Maps a stored log document to the resource the wire carries.
 *
 * @param doc - the stored log document.
 */
const toLog = (doc: ILog): LogResource => Transformer.Resource.toResource<LogResource>(doc)

export const LogTransformers = Transformer.Create({
    Resource: { toLog },
})
