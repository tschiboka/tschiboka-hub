import { Transformer } from '@common-utils'
import type { GymExerciseResource } from '@api/projects'
import type { IGymExercise } from './Exercises.types'

/**
 * Maps a stored exercise document to the resource the wire carries.
 *
 * @param doc - the stored exercise document.
 */
const toExercise = (doc: IGymExercise): GymExerciseResource =>
    Transformer.Resource.toResource<GymExerciseResource>(doc)

export const ExercisesTransformers = Transformer.Create({
    Resource: { toExercise },
})
