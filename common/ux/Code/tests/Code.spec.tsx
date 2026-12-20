import { waitFor } from '@testing-library/react'
import { Browser } from '@common-utils'
import { Accessor, Test } from '@common-ux/Test'
import { CodeTestUtils } from './Code.spec.utils'
import { CodeConstants } from '../Code.constants'

const { LABEL, getCodeBlock, mockCopyToClipboard } = CodeTestUtils

describe('Code', () => {
    beforeEach(() => {
        vi.useFakeTimers({ shouldAdvanceTime: true })
        mockCopyToClipboard.mockClear()
        vi.spyOn(Browser, 'copyToClipboard').mockImplementation(mockCopyToClipboard)
    })

    afterEach(() => {
        vi.restoreAllMocks()
        vi.useRealTimers()
    })

    describe('rendering', () => {
        it('should render the root .Code container', () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content: 'const x = 1' })
            expect(getCodeBlock().node).toHaveClass('Code')
        })

        it('should render the file name when provided', () => {
            Test.Code.Set.mock({
                ariaLabel: LABEL,
                fileName: 'index.js',
                language: 'javascript',
                content: 'const x = 1',
            })
            expect(getCodeBlock().Get.byText('index.js')).toBeInTheDocument()
        })

        it('should render the file name span as empty when fileName is omitted', () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content: 'const x = 1' })
            const fileNameSpan = getCodeBlock().Get.fileName()
            expect(fileNameSpan).toBeInTheDocument()
            expect(fileNameSpan).toHaveTextContent('')
        })

        it('should render the language in brackets', () => {
            Test.Code.Set.mock({
                ariaLabel: LABEL,
                language: 'typescript',
                content: 'const x: number = 1',
            })
            expect(getCodeBlock().Get.byText('[typescript]')).toBeInTheDocument()
        })

        it('should render the language span with correct class', () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'python', content: 'x = 1' })
            const langSpan = getCodeBlock().Get.language()
            expect(langSpan).toBeInTheDocument()
            expect(langSpan).toHaveTextContent('[python]')
        })

        it('should pass content to SyntaxHighlighter', () => {
            const content = 'function hello() { return "world" }'
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content })
            expect(getCodeBlock().Get.highlighter()).toHaveTextContent(content)
        })

        it('should pass language to SyntaxHighlighter', () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'ruby', content: "puts 'hi'" })
            expect(getCodeBlock().Get.highlighterCode()).toHaveClass('language-ruby')
        })

        it('should render the copy control', () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content: 'x' })
            expect(getCodeBlock().Get.copyControl()).toBeInTheDocument()
        })

        it('should label the copy control Copy code', () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content: 'x' })
            expect(getCodeBlock().Get.copyControl()).toHaveAttribute(
                'aria-label',
                CodeConstants.labels.copy,
            )
        })
    })

    describe('copy behaviour', () => {
        it('should call copyToClipboard with content when the copy control is pressed', async () => {
            const content = 'const myCode = true'
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content })

            await getCodeBlock().Do.copy()

            expect(mockCopyToClipboard).toHaveBeenCalledWith(content)
        })

        it('should call copyToClipboard exactly once per press', async () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content: 'x' })

            await getCodeBlock().Do.copy()

            expect(mockCopyToClipboard).toHaveBeenCalledTimes(1)
        })

        it('should label the copy control Copied after a press', async () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content: 'x' })

            await getCodeBlock().Do.copy()

            expect(
                Accessor.screen.getByRole('button', { name: CodeConstants.labels.copied }),
            ).toBeInTheDocument()
        })

        it('should label the copy control Copy code again after two seconds', async () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content: 'x' })

            await getCodeBlock().Do.copy()

            vi.advanceTimersByTime(CodeConstants.copyFeedbackMs)

            await waitFor(() => expect(getCodeBlock().Has.copyControl()).toBe(true))
        })

        it('should call copyToClipboard with the exact content passed as prop', async () => {
            const multiline = 'line1\nline2\nline3'
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content: multiline })

            await getCodeBlock().Do.copy()

            expect(mockCopyToClipboard).toHaveBeenCalledWith(multiline)
        })
    })

    describe('header structure', () => {
        it('should render the header container', () => {
            Test.Code.Set.mock({
                ariaLabel: LABEL,
                fileName: 'app.ts',
                language: 'typescript',
                content: 'x',
            })
            expect(getCodeBlock().Get.header()).toBeInTheDocument()
        })

        it('should render fileName before language in the header', () => {
            Test.Code.Set.mock({
                ariaLabel: LABEL,
                fileName: 'app.ts',
                language: 'typescript',
                content: 'x',
            })
            const header = getCodeBlock().Get.header()
            const children = header?.children
            expect(children?.[0]).toHaveClass('Code__file-name')
            expect(children?.[1]).toHaveClass('Code__language')
        })
    })

    describe('pre', () => {
        it('should draw the code plain when isHighlighted is false', () => {
            Test.Code.Set.mock({
                ariaLabel: LABEL,
                language: 'javascript',
                content: 'x',
                isHighlighted: false,
            })

            expect(getCodeBlock().Get.highlighter().parentElement).toHaveClass('Pre--plain')
        })

        it('should pass the size to the Pre', () => {
            Test.Code.Set.mock({
                ariaLabel: LABEL,
                language: 'javascript',
                content: 'x',
                size: 'lg',
            })

            expect(getCodeBlock().Get.highlighter().parentElement).toHaveClass('Pre--lg')
        })

        it('should carry the size class on its own root', () => {
            Test.Code.Set.mock({
                ariaLabel: LABEL,
                language: 'javascript',
                content: 'x',
                size: 'lg',
            })

            expect(getCodeBlock().node).toHaveClass('Code', 'Pre--lg')
        })
    })

    describe('with various languages and content', () => {
        it('should render with HTML language', () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'html', content: '<div>Hello</div>' })
            expect(getCodeBlock().Get.byText('[html]')).toBeInTheDocument()
            expect(getCodeBlock().Get.highlighterCode()).toHaveClass('language-html')
        })

        it('should render with CSS language', () => {
            Test.Code.Set.mock({
                ariaLabel: LABEL,
                language: 'css',
                content: '.class { color: red }',
            })
            expect(getCodeBlock().Get.byText('[css]')).toBeInTheDocument()
        })

        it('should render empty content', () => {
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content: '' })
            expect(getCodeBlock().Get.highlighter()).toHaveTextContent('')
        })

        it('should render content with special characters', () => {
            const content = 'const x = a < b && c > d'
            Test.Code.Set.mock({ ariaLabel: LABEL, language: 'javascript', content })
            expect(getCodeBlock().Get.highlighter()).toHaveTextContent(content)
        })
    })
})
