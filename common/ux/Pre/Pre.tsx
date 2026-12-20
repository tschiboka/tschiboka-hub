import SyntaxHighlighter from 'react-syntax-highlighter'
import { PreTheme } from './Pre.theme'
import type { PreProps } from './Pre.types'
import './Pre.styles.css'

/**
 * The code itself, coloured by the syntax theme or drawn plain, at one of four sizes.
 *
 * @param props - the snippet, its language, whether to highlight it and how large to draw it.
 * @example
 * <Pre content={snippet} language="json" isHighlighted={false} size="sm" />
 */
export const Pre = ({
    content,
    language,
    isHighlighted = true,
    size = 'md',
    ariaLabel,
    className,
    style,
}: PreProps) => (
    <div
        aria-label={ariaLabel}
        className={[
            'Pre',
            `Pre--${size}`,
            isHighlighted ? 'Pre--highlighted' : 'Pre--plain',
            className,
        ]
            .filter(Boolean)
            .join(' ')}
        style={style}
    >
        <SyntaxHighlighter
            language={isHighlighted ? language : undefined}
            style={isHighlighted ? PreTheme : undefined}
            useInlineStyles={isHighlighted}
            wrapLongLines={language === 'text'}
        >
            {content}
        </SyntaxHighlighter>
    </div>
)
