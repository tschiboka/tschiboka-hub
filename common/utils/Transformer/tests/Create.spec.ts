import { describe, it, expect } from 'vitest'
import { Transformer } from '..'

describe('Transformer.Create', () => {
    it('should return the declared categories as given', () =>
        expect(
            Transformer.Create({
                Request: { toPost: (name: string) => `post:${name}` },
            }).Request.toPost('x'),
        ).toBe('post:x'))

    it('should keep an undeclared category absent', () =>
        expect(
            Object.keys(Transformer.Create({ Request: { toPost: (name: string) => name } })),
        ).toEqual(['Request']))

    it('should keep every declared category callable', () => {
        const transformers = Transformer.Create({
            Resource: { toEvent: (doc: string) => `resource:${doc}` },
            Form: { toFormData: (resource: string) => `form:${resource}` },
            View: { toRow: (resource: string) => `view:${resource}` },
            Request: { toGet: (state: string) => `get:${state}` },
        })

        expect(transformers.Resource.toEvent('a')).toBe('resource:a')
        expect(transformers.Form.toFormData('a')).toBe('form:a')
        expect(transformers.View.toRow('a')).toBe('view:a')
        expect(transformers.Request.toGet('a')).toBe('get:a')
    })

    it('should return the very object it was given', () => {
        const shape = { Request: { toPost: (name: string) => name } }
        expect(Transformer.Create(shape)).toBe(shape)
    })

    it('should pass every argument through to the transform', () =>
        expect(
            Transformer.Create({
                Request: {
                    toPost: (name: string, signedBy: string) => `${name}:${signedBy}`,
                },
            }).Request.toPost('xmas', 'u1'),
        ).toBe('xmas:u1'))

    it('should keep several leaves and verbs callable', () => {
        const transformers = Transformer.Create({
            View: { toRow: (a: string) => `row:${a}`, toCell: (a: string) => `cell:${a}` },
            Resource: {
                toToken: (a: string) => `token:${a}`,
                toVisit: (a: string) => `visit:${a}`,
            },
            Request: { toGet: (a: string) => `get:${a}`, toPost: (a: string) => `post:${a}` },
        })

        expect(transformers.View.toRow('a')).toBe('row:a')
        expect(transformers.View.toCell('a')).toBe('cell:a')
        expect(transformers.Resource.toToken('a')).toBe('token:a')
        expect(transformers.Resource.toVisit('a')).toBe('visit:a')
        expect(transformers.Request.toGet('a')).toBe('get:a')
        expect(transformers.Request.toPost('a')).toBe('post:a')
    })
})
