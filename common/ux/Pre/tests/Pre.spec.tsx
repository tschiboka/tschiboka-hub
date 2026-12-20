import { PreTestUtils } from './Pre.spec.utils'

const { renderPre } = PreTestUtils

describe('Pre', () => {
    describe('content', () =>
        it('should render the content', () =>
            expect(renderPre({ language: 'json', content: '{"a": 1}' }).Get.textContent()).toBe(
                '{"a": 1}',
            )))

    describe('highlighting', () => {
        it('should colour the code by default', () => {
            const pre = renderPre({ language: 'json', content: '{"a": 1}' })

            expect(pre.Get.highlighterCode()).toBeInTheDocument()
        })

        it('should pass the language to the highlighter', () => {
            const pre = renderPre({ language: 'ruby', content: "puts 'hi'" })

            expect(pre.Get.highlighterCode()).toHaveClass('language-ruby')
        })

        it('should mark it plain when not highlighted', () =>
            expect(
                renderPre({
                    language: 'json',
                    content: '{"a": 1}',
                    isHighlighted: false,
                }).Get.className(),
            ).toContain('Pre--plain'))

        it('should still render the content when plain', () => {
            const pre = renderPre({
                language: 'json',
                content: '{"a": 1}',
                isHighlighted: false,
            })

            expect(pre.Get.highlighterCode()).toHaveTextContent('{"a": 1}')
        })

        it('should mark it highlighted by default', () =>
            expect(renderPre({ language: 'json', content: '{}' }).Get.className()).toContain(
                'Pre--highlighted',
            ))

        it('should name no language when plain', () => {
            const pre = renderPre({ language: 'ruby', content: "puts 'hi'", isHighlighted: false })

            expect(pre.Get.highlighterCode()).not.toHaveClass('language-ruby')
        })
    })

    describe('wrapping', () => {
        it('should wrap long lines of text', () => {
            const pre = renderPre({ language: 'text', content: 'a very long line' })

            expect(pre.Get.highlighterCode()).toHaveStyle({ whiteSpace: 'pre-wrap' })
        })

        it('should wrap plain text too', () => {
            const pre = renderPre({
                language: 'text',
                content: 'a very long line',
                isHighlighted: false,
            })

            expect(pre.Get.highlighterCode()).toHaveStyle({ whiteSpace: 'pre-wrap' })
        })

        it('should leave json to scroll', () => {
            const pre = renderPre({ language: 'json', content: '{"a": 1}' })

            expect(pre.Get.highlighterCode()).toHaveStyle({ whiteSpace: 'pre' })
        })
    })

    describe('attributes', () => {
        it('should carry a given aria label', () =>
            expect(
                renderPre({ language: 'json', content: '{}', ariaLabel: 'the answer' }).node,
            ).toHaveAttribute('aria-label', 'the answer'))

        it('should add a given class to its own', () =>
            expect(
                renderPre({ language: 'json', content: '{}', className: 'custom' }).node,
            ).toHaveClass('Pre', 'custom'))

        it('should carry a given style', () =>
            expect(
                renderPre({ language: 'json', content: '{}', style: { maxWidth: '300px' } }).node,
            ).toHaveStyle({ maxWidth: '300px' }))
    })

    describe('size', () => {
        it.each(['xs', 'sm', 'md', 'lg'] as const)('should carry the %s size class', (size) =>
            expect(renderPre({ language: 'json', content: '{}', size }).Get.className()).toContain(
                `Pre--${size}`,
            ),
        )

        it('should draw at md by default', () =>
            expect(renderPre({ language: 'json', content: '{}' }).Get.className()).toContain(
                'Pre--md',
            ))
    })
})
