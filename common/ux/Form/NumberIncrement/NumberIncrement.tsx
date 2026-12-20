import { useId, useState } from 'react'
import { BsDash, BsPlus } from 'react-icons/bs'
import { useController } from 'react-hook-form'
import { isDefined, Numbers } from '@common-utils'
import { FormHooks } from '../Form.hooks'
import { Info, InfoNote } from '../../Info'
import type { NumberIncrementProps } from './NumberIncrement.types'
import type { FieldValues } from '../Form.types'
import '../Form.styles.css'
import './NumberIncrement.css'

/**
 * A whole-number field with a − and a + beside it: digits only, held inside its bounds while
 * typed, each button dead on the bound it would cross.
 *
 * @template T - the form's field values, which the field names its own from.
 * @param props - what the element is given.
 * @example
 * <NumberIncrement name="seats" control={control} label="Seats" min={1} max={100} />
 */
export const NumberIncrement = <TFieldValues extends FieldValues = FieldValues>({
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
}: NumberIncrementProps<TFieldValues>) => {
    const { field, fieldState } = useController({ name, control })
    const { shown, current, handleChange, resetDraft } = FormHooks.useCountDraft({
        value: field.value,
        onChange: field.onChange,
        min,
        max,
    })
    const [isInfoOpen, setIsInfoOpen] = useState(false)
    const infoId = useId()
    const count = current ?? 0
    const base = ariaLabel ?? label ?? name
    const canDecrease = !isDefined(min) || count > min
    const canIncrease = !isDefined(max) || count < max
    const handleStep = (delta: number) => {
        resetDraft()
        field.onChange(Numbers.keepWithin(count + delta, min, max))
    }

    return (
        <div
            className={`number-field number-field--${size} number-increment ${className ?? ''}`}
            style={style}
        >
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
                <button
                    type="button"
                    className="number-increment__btn number-increment__btn--decrease"
                    aria-label={`Decrease ${base}`}
                    disabled={disabled || !canDecrease}
                    onClick={() => handleStep(-1)}
                >
                    <BsDash />
                </button>
                <input
                    id={name}
                    type="number"
                    className="number-field__input"
                    min={min}
                    max={max}
                    step={1}
                    disabled={disabled}
                    placeholder={placeholder}
                    aria-label={base}
                    value={shown}
                    onChange={(event) => handleChange(event.currentTarget)}
                    onFocus={(event) => event.currentTarget.select()}
                    onBlur={resetDraft}
                />
                <button
                    type="button"
                    className="number-increment__btn number-increment__btn--increase"
                    aria-label={`Increase ${base}`}
                    disabled={disabled || !canIncrease}
                    onClick={() => handleStep(1)}
                >
                    <BsPlus />
                </button>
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
