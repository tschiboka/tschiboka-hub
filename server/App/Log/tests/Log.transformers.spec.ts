import { describe, expect, it } from 'vitest'
import { LogModel } from '../Log.model'
import { LogTransformers } from '../Log.transformers'

describe('LogTransformers.Resource', () =>
    it('should map a stored log to a resource with a string id and no version key', () => {
        const doc = new LogModel({
            timestamp: '2026-12-19T01:00:00.000Z',
            name: 'test',
            message: 'failure',
            stack: 'Error: failure',
        })

        const resource = LogTransformers.Resource.toLog(doc)

        expect(resource._id).toBe(String(doc._id))
        expect(resource.message).toBe('failure')
        expect(resource).not.toHaveProperty('__v')
    }))
