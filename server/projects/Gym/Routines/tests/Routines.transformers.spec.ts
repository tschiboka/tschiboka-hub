import { describe, expect, it } from 'vitest'
import { RoutinesModel } from '../Routines.model'
import { RoutinesTransformers } from '../Routines.transformers'

describe('RoutinesTransformers.Resource', () =>
    it('should map a stored routine to a resource with its ids as strings', () => {
        const doc = new RoutinesModel({
            name: 'Push Day',
            entries: [{ exerciseId: '64b111111111111111111111', order: 1 }],
            source: 'user',
            ownerId: '64c222222222222222222222',
        })

        const resource = RoutinesTransformers.Resource.toRoutine(doc)

        expect(resource._id).toBe(String(doc._id))
        expect(resource.ownerId).toBe('64c222222222222222222222')
        expect(resource.entries[0].exerciseId).toBe('64b111111111111111111111')
        expect(resource).not.toHaveProperty('__v')
    }))
