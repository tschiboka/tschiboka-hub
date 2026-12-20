import { useId, useState } from 'react'
import { useController } from 'react-hook-form'
import { isNumber } from '@common-utils'
import { DurationUtils } from './Duration.utils'
import { DurationConstants } from './Duration.constants'
import { UnitField } from './components'
import { Info, InfoNote } from '../../Info'
import type { Optional } from '@common-utils'
import type { DurationProps, DurationUnit } from './Duration.types'
import type { FieldValues } from '../Form.types'
import '../Form.styles.css'
import './Duration.css'

/**
 * A duration field: one count per allowed unit, added up into the milliseconds the form stores.
 * Each count is typed or picked from its unit's dropdown.
 *
 * @template T - the form's field values, which the field names its own from.
 * @param props - what the element is given.
 * @example
 * <Duration name="sessionHeartbeatInMs" control={control} units={['hour', 'minute']} />
 */
export const Duration = <T extends FieldValues>({
    name,
    control,
    units,
    label,
    required,
    info,
    ariaLabel,
    className,
    style,
}: DurationProps<T>) => {
    const { field, fieldState } = useController({ name, control })
    const [isInfoOpen, setIsInfoOpen] = useState(false)
    const infoId = useId()
    const totalMs = isNumber(field.value) ? field.value : 0
    const parts = DurationUtils.getParts(totalMs, units)
    const baseLabel = ariaLabel ?? label ?? name

    const handleChange = (unit: DurationUnit, count: Optional<number>) =>
        field.onChange(DurationUtils.getTotalMs({ ...parts, [unit]: count ?? 0 }))

    return (
        <div
            className={`duration-field ${className ?? ''}`}
            style={style}
            role="group"
            aria-label={ariaLabel ?? label}
        >
            {label && (
                <span className={`duration-field__label${required ? ' field-required' : ''}`}>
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
            <div className="duration-field__units">
                {DurationUtils.getOrderedUnits(units).map((unit) => (
                    <UnitField
                        key={unit}
                        unit={unit}
                        count={parts[unit]}
                        label={`${baseLabel} ${DurationConstants.unitLabels[unit]}`}
                        onChange={(count) => handleChange(unit, count)}
                    />
                ))}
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
