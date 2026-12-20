import { useEffect, useState } from 'react'
import { MdCheck, MdContentCopy } from 'react-icons/md'
import { Browser } from '@common-utils'
import { CodeConstants } from './Code.constants'
import { Pre } from '../Pre'
import type { PreSize } from '../Pre'
import type { AccessibleProps } from '../index.types'
import './Code.styles.css'

type CodeProps = AccessibleProps & {
    fileName?: string
    language: string
    content: string
    isHighlighted?: boolean
    size?: PreSize
    highlightRow?: [number]
}

/**
 * A code block: its header — file name, language and copy control — over a `Pre`.
 *
 * @param props - the snippet, its language, whether to highlight it and how large to draw it.
 * @example
 * <Code language="ts" content={source} fileName="Example.ts" />
 */
export const Code = ({
    fileName,
    language,
    content,
    isHighlighted = true,
    size = 'md',
    ariaLabel,
    className,
    style,
}: CodeProps) => {
    const [isCopied, setIsCopied] = useState(false)

    useEffect(() => {
        if (!isCopied) return

        const id = window.setTimeout(() => setIsCopied(false), CodeConstants.copyFeedbackMs)
        return () => window.clearTimeout(id)
    }, [isCopied])

    const copy = () => {
        void Browser.copyToClipboard(content)
        setIsCopied(true)
    }

    return (
        <div
            aria-label={ariaLabel}
            className={[className ?? 'Code', `Pre--${size}`].join(' ')}
            style={style}
        >
            <div className="Code__header">
                <span className="Code__file-name">{fileName}</span>
                <span className="Code__language">[{language}]</span>
                <button
                    type="button"
                    className="Code__copy"
                    aria-label={isCopied ? CodeConstants.labels.copied : CodeConstants.labels.copy}
                    onClick={copy}
                >
                    {isCopied ? <MdCheck /> : <MdContentCopy />}
                </button>
            </div>
            <Pre content={content} language={language} isHighlighted={isHighlighted} size={size} />
        </div>
    )
}
