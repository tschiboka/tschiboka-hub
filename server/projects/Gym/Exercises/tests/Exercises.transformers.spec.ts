import { describe, expect, it } from 'vitest'
import { ExercisesModel } from '../Exercises.model'
import { ExercisesTransformers } from '../Exercises.transformers'

describe('ExercisesTransformers.Resource', () =>
    it('should map a stored exercise to a resource with the owner id as a string', () => {
        const doc = new ExercisesModel({
            name: 'Push-up',
            type: 'strength',
            primaryMuscleGroups: ['upper_chest'],
            source: 'user',
            ownerId: '64b000000000000000000000',
        })

        const resource = ExercisesTransformers.Resource.toExercise(doc)

        expect(resource._id).toBe(String(doc._id))
        expect(resource.ownerId).toBe('64b000000000000000000000')
        expect(resource).not.toHaveProperty('__v')
    }))
