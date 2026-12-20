import { describe, expect, it } from 'vitest'
import { CategoryModel } from '../Category.model'
import { CategoryTransformers } from '../Category.transformers'

describe('CategoryTransformers.Resource', () =>
    it('should map a stored category to a resource with string ids and an ISO date', () => {
        const doc = new CategoryModel({
            name: 'Work',
            description: 'Work category',
            userId: '64b000000000000000000000',
            created_at: new Date('2026-12-19T01:00:00.000Z'),
        })

        const resource = CategoryTransformers.Resource.toCategory(doc)

        expect(resource._id).toBe(String(doc._id))
        expect(resource.userId).toBe('64b000000000000000000000')
        expect(resource.created_at).toBe('2026-12-19T01:00:00.000Z')
    }))
