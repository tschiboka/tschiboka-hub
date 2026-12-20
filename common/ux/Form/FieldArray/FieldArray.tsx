import { useId, useState } from 'react'
import { BsPlus, BsTrash } from 'react-icons/bs'
import { useController } from 'react-hook-form'
import { Arrays, isEmpty, isArray } from '@common-utils'
import { Info, InfoNote } from '../../Info'
import type { FieldArrayProps } from './FieldArray.types'
import type { FieldValues } from '../Form.types'
import '../Form.styles.css'
import './FieldArray.css'

/**
 * A list of names the reader grows and edits in place: one row per name with its trash, and a
 * trailing empty row whose plus — or Enter — appends what is typed.
 *
 * @template T - the form's field values, which the field names its own from.
 * @param props - what the element is given.
 * @example
 * <FieldArray name="enabledFeatures" control={control} label="Enabled features" />
 */
export const FieldArray = <TFieldValues extends FieldValues = FieldValues>({
    name,
    control,
    label,
    required,
    info,
    placeholder,
    maxLength,
    disabled,
    ariaLabel,
    className,
    style,
}: FieldArrayProps<TFieldValues>) => {
    const { field, fieldState } = useController({ name, control })
    const [draft, setDraft] = useState('')
    const [isInfoOpen, setIsInfoOpen] = useState(false)
    const infoId = useId()

    const items: string[] = isArray(field.value) ? field.value : []
    const base = ariaLabel ?? label ?? name

    const handleAdd = () => {
        const text = draft.trim()
        if (isEmpty(text)) return
        field.onChange(Arrays.append(items, text))
        setDraft('')
    }
    const handleEdit = (index: number, text: string) =>
        field.onChange(Arrays.updateAt(items, index, text))
    const handleRemove = (index: number) => field.onChange(Arrays.removeAt(items, index))

    return (
        <div className={`field-array ${className ?? ''}`} style={style}>
            {label && (
                <span className={`field-array__label${required ? ' field-required' : ''}`}>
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
            {items.map((item, index) => (
                <div key={index} className="field-array__row">
                    <input
                        type="text"
                        className="field-array__input"
                        value={item}
                        maxLength={maxLength}
                        disabled={disabled}
                        aria-label={`${base} ${index + 1}`}
                        onChange={(event) => handleEdit(index, event.currentTarget.value)}
                    />
                    <button
                        type="button"
                        className="field-array__remove"
                        aria-label={`Remove ${base} ${index + 1}`}
                        disabled={disabled}
                        onClick={() => handleRemove(index)}
                    >
                        <BsTrash />
                    </button>
                </div>
            ))}
            <div className="field-array__row">
                <input
                    type="text"
                    className="field-array__input"
                    value={draft}
                    maxLength={maxLength}
                    disabled={disabled}
                    placeholder={placeholder}
                    aria-label={`New ${base}`}
                    onChange={(event) => setDraft(event.currentTarget.value)}
                    onKeyDown={(event) => {
                        if (event.key !== 'Enter') return
                        event.preventDefault()
                        handleAdd()
                    }}
                />
                <button
                    type="button"
                    className="field-array__add"
                    aria-label={`Add ${base}`}
                    disabled={disabled || isEmpty(draft.trim())}
                    onClick={handleAdd}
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
