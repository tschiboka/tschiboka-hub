import { useId, useState } from 'react'
import { Const } from '@common-ux/Const'
import { Info, InfoNote } from '../../Info'
import type { ReactNode } from 'react'
import type { AccessibleProps } from '../../index.types'
import '../Form.styles.css'

type LabelProps = AccessibleProps & {
    for: string
    children?: ReactNode
    required?: boolean
    info?: string
}

/**
 * The label a field is named by; its optional icon opens the field's guidance under the control.
 *
 * @param props - what the element is given.
 * @example
 * <Label for="email">Email</Label>
 */
export const Label = ({
    for: htmlFor,
    children,
    ariaLabel,
    required,
    info,
    className,
    style,
}: LabelProps) => {
    const [isInfoOpen, setIsInfoOpen] = useState(false)
    const infoId = useId()

    return (
        <>
            <label
                htmlFor={htmlFor}
                aria-label={ariaLabel}
                className={`form-label${required ? ' field-required' : ''} ${className || ''}`}
                style={{ zIndex: Const.ZIndex.base, ...style }}
            >
                {children}
                {info && !isInfoOpen && (
                    <Info
                        isOpen={isInfoOpen}
                        controls={infoId}
                        onToggle={() => setIsInfoOpen(!isInfoOpen)}
                    />
                )}
            </label>
            {info && isInfoOpen && (
                <InfoNote id={infoId} text={info} onClose={() => setIsInfoOpen(false)} />
            )}
        </>
    )
}
