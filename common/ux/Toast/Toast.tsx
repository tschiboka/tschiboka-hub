import { useEffect, useState } from 'react'
import { MdCheck, MdContentCopy } from 'react-icons/md'
import { Browser, DateTime } from '@common-utils'
import { isDefined } from '@common-utils/Predicate'
import { ToastConstants } from './Toast.constants'
import { ToastUtils } from './Toast.utils'
import { Pill } from '../Pill'
import { Pre } from '../Pre'
import type { ToastProps } from './Toast.types'
import './Toast.styles.css'

/**
 * One transient message, shown over the page rather than inside it.
 *
 * @param props - what the message says, how it reads, and what the reader may do with it.
 * @example
 * <Toast title="Something went wrong" message="Failed to load home" kind="SERVER" status="500 Internal Server Error" />
 */
export const Toast = ({
    title,
    message,
    variant = 'error',
    kind,
    status,
    detail,
    dismissAfterMs,
    isExpanded = true,
    onPause,
    onResume,
    actions,
    onDismiss,
}: ToastProps) => {
    const [isHovered, setIsHovered] = useState(false)
    const [isCopied, setIsCopied] = useState(false)
    const [remainingMs, setRemainingMs] = useState(isDefined(dismissAfterMs) ? dismissAfterMs : 0)
    const tone = (status ? ToastUtils.toStatusVariant(status) : undefined) ?? variant
    const { Icon } = ToastConstants.variants[tone]
    const isPaused = isHovered
    const isTimed = isDefined(dismissAfterMs)
    const secondMs = DateTime.Units.Ms.fromSec(1)

    useEffect(() => {
        if (!isTimed || isPaused) return

        const interval = setInterval(
            () => setRemainingMs((current) => Math.max(0, current - secondMs)),
            secondMs,
        )

        return () => clearInterval(interval)
    }, [isTimed, isPaused, secondMs])

    useEffect(() => {
        if (!isCopied) return

        const id = window.setTimeout(() => setIsCopied(false), ToastConstants.copyFeedbackMs)
        return () => window.clearTimeout(id)
    }, [isCopied])

    const copyDetail = () => {
        if (!detail) return

        void Browser.copyToClipboard(detail)
        setIsCopied(true)
    }

    const detailLanguage = isDefined(detail) ? ToastUtils.toDetailLanguage(detail) : 'text'

    const hold = () => {
        setIsHovered(true)
        onPause?.()
    }

    const release = () => {
        setIsHovered(false)
        onResume?.()
    }

    return (
        <div
            className={`Toast Toast--${tone}`}
            role="alert"
            onMouseEnter={hold}
            onMouseLeave={release}
            onFocus={hold}
            onBlur={release}
        >
            <div className="Toast__header">
                <span className="Toast__icon" aria-hidden="true">
                    <Icon size={ToastConstants.iconSize} />
                </span>
                <span className="Toast__title">{title}</span>
                {onDismiss && (
                    <button
                        type="button"
                        className="Toast__dismiss"
                        aria-label={ToastConstants.labels.dismiss}
                        onClick={onDismiss}
                    >
                        ×<kbd className="Toast__key">{ToastConstants.labels.esc}</kbd>
                    </button>
                )}
            </div>
            <span className="Toast__message">{message}</span>
            {(kind || status) && (
                <div className="Toast__meta">
                    <div className="Toast__pills">
                        {status ? (
                            <Pill
                                label={ToastUtils.toStatusLabel(status)}
                                color={ToastUtils.toStatusColor(status)}
                                variant="outlined"
                            />
                        ) : (
                            kind && (
                                <Pill
                                    label={kind}
                                    color={ToastConstants.kindPill}
                                    variant="outlined"
                                />
                            )
                        )}
                    </div>
                </div>
            )}
            {(detail || actions) && (
                <div className="Toast__body">
                    {isExpanded && detail && (
                        <div className="Toast__detail-row">
                            <Pre
                                className="Toast__detail"
                                content={detail}
                                language={detailLanguage}
                                isHighlighted={detailLanguage === 'json'}
                                size="sm"
                            />
                            <button
                                type="button"
                                className="Toast__copy"
                                aria-label={
                                    isCopied
                                        ? ToastConstants.labels.copied
                                        : ToastConstants.labels.copy
                                }
                                onClick={copyDetail}
                            >
                                {isCopied ? <MdCheck /> : <MdContentCopy />}
                            </button>
                        </div>
                    )}
                    {actions && <div className="Toast__actions">{actions}</div>}
                </div>
            )}
            {isTimed && (
                <span
                    className={`Toast__countdown${isPaused ? ' Toast__countdown--paused' : ''}`}
                    aria-hidden="true"
                >
                    {isPaused
                        ? ToastConstants.labels.paused
                        : ToastConstants.labels.countdown(Math.ceil(remainingMs / secondMs))}
                </span>
            )}
            {isTimed && (
                <span className="Toast__bar" aria-hidden="true">
                    <span
                        className={`Toast__bar-fill${isPaused ? ' Toast__bar-fill--paused' : ''}`}
                        style={{ animationDuration: `${dismissAfterMs}ms` }}
                    />
                </span>
            )}
        </div>
    )
}
