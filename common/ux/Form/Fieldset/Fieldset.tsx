import { useId, useState } from 'react'
import { Info, InfoNote } from '../../Info'
import type { ReactNode } from 'react'
import type { AccessibleProps } from '../../index.types'
import '../Form.styles.css'

type FieldsetProps = AccessibleProps & {
    children: ReactNode
    label?: string
    info?: string
    disabled?: boolean
}

/**
 * A group of fields, named and disabled as one, with an optional icon beside its legend that
 * swaps for the group's guidance under it, closed by its ×.
 *
 * @param props - what the element is given.
 * @example
 * <Fieldset label="Users" disabled>
 *     <Form.Input name="email" control={control} type="email" />
 * </Fieldset>
 */
export const Fieldset = ({
    children,
    label,
    info,
    ariaLabel,
    className,
    style,
    disabled,
}: FieldsetProps) => {
    const [isInfoOpen, setIsInfoOpen] = useState(false)
    const infoId = useId()

    return (
        <fieldset className={className} aria-label={ariaLabel} style={style} disabled={disabled}>
            {(label || (info && !isInfoOpen)) && (
                <legend className="form-legend">
                    {label}
                    {info && !isInfoOpen && (
                        <Info
                            isOpen={isInfoOpen}
                            controls={infoId}
                            onToggle={() => setIsInfoOpen(!isInfoOpen)}
                        />
                    )}
                </legend>
            )}
            {info && isInfoOpen && (
                <InfoNote id={infoId} text={info} onClose={() => setIsInfoOpen(false)} />
            )}
            {children}
        </fieldset>
    )
}
