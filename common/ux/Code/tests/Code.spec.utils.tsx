import { Test } from '@common-ux/Test'

const LABEL = 'test-code'

const getCodeBlock = () => Test.Code('test-code')

const mockCopyToClipboard = vi.fn().mockResolvedValue(undefined)

export const CodeTestUtils = { LABEL, getCodeBlock, mockCopyToClipboard }
