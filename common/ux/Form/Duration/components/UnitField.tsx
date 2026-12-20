import { DurationConstants } from '../Duration.constants'
import { NumberOptions } from '../../NumberOptions'
import type { Optional } from '@common-utils'
import type { DurationUnit } from '../Duration.types'

type UnitFieldProps = {
    unit: DurationUnit
    count: number
    label: string
    onChange: (count: Optional<number>) => void
}

/**
 * One unit of a duration: its count box and dropdown, with the unit's name beside it.
 *
 * @param props - the unit, its count, the input's label and its change handler.
 * @example
 * <UnitField unit="hour" count={1} label="Duration Hours" onChange={handleChange} />
 */
export const UnitField = ({ unit, count, label, onChange }: UnitFieldProps) => {
    const unitLabel = DurationConstants.unitLabels[unit]

    return (
        <div className="duration-field__unit">
            <NumberOptions
                className="duration-field__field"
                value={count}
                onChange={onChange}
                options={DurationConstants.unitValues[unit]}
                min={0}
                max={DurationConstants.unitMax[unit]}
                placeholder="0"
                ariaLabel={label}
                optionName={unitLabel}
            />
            <span>{unitLabel}</span>
        </div>
    )
}
