import { describe, it, expect } from 'vitest'
import { ToastUtils } from '../Toast.utils'

describe('ToastUtils.toStatusLabel', () => {
    it.each([
        ['200 OK', '200 - OK'],
        ['404 Not Found', '404 - Not Found'],
        ['500 Internal Server Error', '500 - Internal Server Error'],
    ])('should join the code and its text with a dash: %s', (status, expected) =>
        expect(ToastUtils.toStatusLabel(status)).toBe(expected),
    )

    it.each(['500', 'No response'])('should leave a status with no text as it is: %s', (status) =>
        expect(ToastUtils.toStatusLabel(status)).toBe(status),
    )
})

describe('ToastUtils.toDetailLanguage', () =>
    it.each([
        ['{"settings":{"maxUsers":10}}', 'json'],
        ['[1, 2]', 'json'],
        ['CastError: Cast to ObjectId failed for value "home" at path "_id"', 'text'],
        ['42', 'text'],
        ['"a bare string"', 'text'],
    ] as const)('should read %s as %s', (detail, expected) =>
        expect(ToastUtils.toDetailLanguage(detail)).toBe(expected),
    ))

describe('ToastUtils.toStatusColor', () =>
    it.each([
        ['200 OK', 'success'],
        ['201 Created', 'success'],
        ['301 Moved Permanently', 'accent'],
        ['304 Not Modified', 'accent'],
        ['400 Bad Request', 'warning'],
        ['401 Unauthorized', 'warning'],
        ['404 Not Found', 'warning'],
        ['422 Unprocessable Entity', 'warning'],
        ['429 Too Many Requests', 'warning'],
        ['403 Forbidden', 'error'],
        ['405 Method Not Allowed', 'error'],
        ['416 Range Not Satisfiable', 'error'],
        ['417 Expectation Failed', 'error'],
        ["418 I'm a teapot", 'error'],
        ['500 Internal Server Error', 'error'],
        ['503 Service Unavailable', 'error'],
        ['No response', 'gray'],
    ] as const)('should colour %s as %s', (status, expected) =>
        expect(ToastUtils.toStatusColor(status)).toBe(expected),
    ))

describe('ToastUtils.toStatusVariant', () =>
    it.each([
        ['200 OK', 'success'],
        ['301 Moved Permanently', 'info'],
        ['400 Bad Request', 'warning'],
        ['403 Forbidden', 'error'],
        ['500 Internal Server Error', 'error'],
        ['No response', undefined],
    ] as const)('should map %s to the %s tone', (status, expected) =>
        expect(ToastUtils.toStatusVariant(status)).toBe(expected),
    ))
