import { useId, useRef, useState } from 'react'
import { BsChevronDown } from 'react-icons/bs'
import { Const } from '@common-ux/Const'
import { FormHooks } from '../Form.hooks'
import { Info, InfoNote } from '../../Info'
import type { FocusEvent, KeyboardEvent } from 'react'
import type { NumberOptionsProps } from './NumberOptions.types'
import '../Form.styles.css'
import './NumberOptions.css'

/**
 * A whole-number field with a dropdown of allowed counts: digits only, held inside its bounds
 * while typing, one picked from its list with the chevron.
 *
 * @param props - the value and its handler, the choices, and the field's bounds and labels.
 * @example
 * <NumberOptions value={count} onChange={setCount} options={[0, 1, 2]} label="Count" />
 */
export const NumberOptions = ({
    value,
    onChange,
    options,
    label,
    required,
    info,
    optionName,
    min,
    max,
    size = 'md',
    disabled,
    placeholder,
    error,
    ariaLabel,
    className,
    style,
}: NumberOptionsProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const [isInfoOpen, setIsInfoOpen] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)
    const infoId = useId()
    const { shown, current, handleChange, resetDraft } = FormHooks.useCountDraft({
        value,
        onChange,
        min,
        max,
    })

    const name = ariaLabel ?? label ?? optionName ?? 'value'

    const handlePick = (picked: number) => {
        resetDraft()
        onChange(picked)
        setIsOpen(false)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setIsOpen(false)
        if (event.key === 'ArrowDown') setIsOpen(true)
    }

    const handleLeave = (event: FocusEvent) => {
        resetDraft()
        if (!containerRef.current?.contains(event.relatedTarget)) setIsOpen(false)
    }

    return (
        <div
            ref={containerRef}
            className={`number-field number-field--${size} number-options ${className ?? ''}`}
            style={style}
            onBlur={handleLeave}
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
                <input
                    type="number"
                    className="number-field__input"
                    min={min}
                    max={max}
                    step={1}
                    disabled={disabled}
                    placeholder={placeholder}
                    role="combobox"
                    aria-expanded={isOpen}
                    aria-label={name}
                    value={shown}
                    onChange={(event) => handleChange(event.currentTarget)}
                    onFocus={(event) => {
                        setIsOpen(true)
                        event.currentTarget.select()
                    }}
                    onKeyDown={handleKeyDown}
                />
                <button
                    type="button"
                    className="number-options__chevron"
                    aria-label={`Choose ${optionName ?? label ?? 'value'}`}
                    disabled={disabled}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <BsChevronDown />
                </button>
                {isOpen && (
                    <ul
                        className="number-options__list"
                        role="listbox"
                        aria-label={optionName ?? `${name} options`}
                        style={{ zIndex: Const.ZIndex.dropdown }}
                    >
                        {options.map((option) => (
                            <li key={option}>
                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={option === current}
                                    onClick={() => handlePick(option)}
                                >
                                    {option}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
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
