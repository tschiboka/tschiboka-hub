import { useId, useState } from 'react'
import { Const } from '@common-ux/Const'
import { Info, InfoNote } from '../../Info'
import type { ReactNode } from 'react'
import type { AccessibleProps } from '../../index.types'
import '../Form.styles.css'
import './RadioGroup.css'

type RadioGroupProps = AccessibleProps & {
    label: string
    htmlFor: string
    children: ReactNode
    info?: string
    error?: string
}

/**
 * A named set of radios, with the guidance and the error that belong to the set.
 *
 * @param props - what the element is given.
 * @example
 * <RadioGroup label="Plan" htmlFor="plan">
 *     <RadioButton name="plan" control={control} value="monthly" onChange={pick} />
 * </RadioGroup>
 */
export const RadioGroup = ({
    label,
    htmlFor,
    children,
    info,
    error,
    ariaLabel,
    className,
    style,
}: RadioGroupProps) => {
    const [isInfoOpen, setIsInfoOpen] = useState(false)
    const infoId = useId()

    return (
        <div className={`radio-field ${className || ''}`.trim()} style={style}>
            <div className="radio-group" aria-label={ariaLabel || label} role="radiogroup">
                <label htmlFor={htmlFor} style={{ zIndex: Const.ZIndex.base }}>
                    {label}
                    {info && !isInfoOpen && (
                        <Info
                            isOpen={isInfoOpen}
                            controls={infoId}
                            onToggle={() => setIsInfoOpen(!isInfoOpen)}
                        />
                    )}
                </label>
                {children}
            </div>
            {info && isInfoOpen && (
                <InfoNote id={infoId} text={info} onClose={() => setIsInfoOpen(false)} />
            )}
            {error && (
                <p className="error-msg" role="alert">
                    *{error}
                </p>
            )}
        </div>
    )
}
