import { describe, it, expect } from 'vitest'
import { Numbers } from '..'
import type { Optional } from '../../Generics'

describe('Numbers.truncateTo', () =>
    it.each<[number, number, number]>([
        [3.14159, 2, 3.14],
        [3.14159, 4, 3.1415],
        [3.1, 2, 3.1],
        [3, 2, 3],
        [0, 2, 0],
        [0.001, 2, 0],
        [0.999, 2, 0.99],
        [-3.14159, 2, -3.14],
        [-3.14159, 4, -3.1415],
        [-0.001, 2, -0],
        [999.9999, 2, 999.99],
        [1.005, 2, 1],
    ])('should truncate %f to %i places, giving %f', (value, places, expected) =>
        expect(Numbers.truncateTo(value, places)).toBe(expected),
    ))

describe('Numbers.keepWithin', () =>
    it.each<[number, Optional<number>, Optional<number>, number]>([
        [5, 1, 10, 5],
        [0, 1, 10, 1],
        [12, 1, 10, 10],
        [1, 1, 10, 1],
        [10, 1, 10, 10],
        [-3, 1, 10, 1],
        [5, undefined, 10, 5],
        [12, undefined, 10, 10],
        [5, 1, undefined, 5],
        [-3, 1, undefined, 1],
        [5, undefined, undefined, 5],
    ])('should hold %f between %s and %s, giving %f', (value, min, max, expected) =>
        expect(Numbers.keepWithin(value, min, max)).toBe(expected),
    ))
