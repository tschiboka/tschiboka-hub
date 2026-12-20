import { useId, useState } from 'react'
import { useController } from 'react-hook-form'
import { FormHooks } from '../Form.hooks'
import { Info, InfoNote } from '../../Info'
import type { NumberInputProps } from './NumberInput.types'
import type { FieldValues } from '../Form.types'
import '../Form.styles.css'
import './NumberInput.css'

/**
 * A whole-number field: digits only, held inside its bounds while typing, with no spinners.
 *
 * @template T - the form's field values, which the field names its own from.
 * @param props - what the element is given.
 * @example
 * <NumberInput name="maxUsers" control={control} label="Max users" min={1} max={10000} />
 */
export const NumberInput = <TFieldValues extends FieldValues = FieldValues>({
    name,
    control,
    label,
    required,
    info,
    min,
    max,
    size = 'md',
    disabled,
    placeholder,
    ariaLabel,
    className,
    style,
}: NumberInputProps<TFieldValues>) => {
    const { field, fieldState } = useController({ name, control })
    const { shown, handleChange, resetDraft } = FormHooks.useCountDraft({
        value: field.value,
        onChange: field.onChange,
        min,
        max,
    })
    const [isInfoOpen, setIsInfoOpen] = useState(false)
    const infoId = useId()

    return (
        <div className={`number-field number-field--${size} ${className ?? ''}`} style={style}>
            {label && (
                <span className={`number-field__label${required ? ' field-required' : ''}`}>
                    {label}
                    {info && !isInfoOpen && (
                        <Info
                            isOpen={isInfoOpen}
                            controls={infoId}
                            onToggle={() => setIsInfoOpen(!isInfoOpen)}
                        />
                    )}
                </span>
            )}
            <div className="number-field__box">
                <input
                    id={name}
                    type="number"
                    className="number-field__input"
                    min={min}
                    max={max}
                    step={1}
                    disabled={disabled}
                    placeholder={placeholder}
                    aria-label={ariaLabel ?? label ?? name}
                    value={shown}
                    onChange={(event) => handleChange(event.currentTarget)}
                    onFocus={(event) => event.currentTarget.select()}
                    onBlur={resetDraft}
                />
            </div>
            {info && isInfoOpen && (
                <InfoNote id={infoId} text={info} onClose={() => setIsInfoOpen(false)} />
            )}
            {fieldState.error && (
                <p className="error-msg" role="alert">
                    *{fieldState.error.message}
                </p>
            )}
        </div>
    )
}
