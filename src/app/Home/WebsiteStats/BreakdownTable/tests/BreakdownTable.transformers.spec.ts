import { describe, expect, it } from 'vitest'
import { Paths } from '@common-utils'
import { BreakdownTableMocks } from './BreakdownTable.mocks'
import { BreakdownTableTransformers } from '../BreakdownTable.transformers'

const { tableState } = BreakdownTableMocks

describe('BreakdownTableTransformers', () => {
    it('should carry the filters it was given', () => {
        const query = BreakdownTableTransformers.Request.toGet(tableState.build())

        expect(query.path).toBe(Paths.Client.Portfolio.Article.Maybe)
        expect(query.type).toBe('message')
    })

    it('should name the sort column and send no direction when descending', () => {
        const query = BreakdownTableTransformers.Request.toGet(tableState.build())

        expect(query.sortBy).toBe('datetime')
        expect(query.asc).toBeUndefined()
    })

    it('should send the direction when ascending', () => {
        const ascending = tableState
            .modify({ sorting: { column: 'path', direction: 'asc' } })
            .build()

        const query = BreakdownTableTransformers.Request.toGet(ascending)

        expect(query.sortBy).toBe('path')
        expect(query.asc).toBe('true')
    })

    it('should stringify the page number and the page size', () => {
        const paged = tableState.modify({ pagination: { pageNumber: 2, pageSize: 50 } }).build()

        const query = BreakdownTableTransformers.Request.toGet(paged)

        expect(query.pageNumber).toBe('2')
        expect(query.pageSize).toBe('50')
    })

    it('should send no sort when the table sorts by a column the API does not know', () => {
        const unsorted = tableState.modify({ sorting: { column: '', direction: 'asc' } }).build()

        expect(BreakdownTableTransformers.Request.toGet(unsorted).sortBy).toBeUndefined()
    })
})
