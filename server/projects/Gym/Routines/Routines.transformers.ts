import { Transformer } from '@common-utils'
import type { GymRoutineResource } from '@api/projects'
import type { IGymRoutine } from './Routines.types'

/**
 * Maps a stored routine document to the resource the wire carries.
 *
 * @param doc - the stored routine document.
 */
const toRoutine = (doc: IGymRoutine): GymRoutineResource =>
    Transformer.Resource.toResource<GymRoutineResource>(doc)

export const RoutinesTransformers = Transformer.Create({
    Resource: { toRoutine },
})
