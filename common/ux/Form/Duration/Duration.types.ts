import type { Control, Path } from 'react-hook-form'
import type { FieldValues } from '../Form.types'
import type { AccessibleProps } from '../../index.types'

export type DurationUnit =
    'year' | 'month' | 'week' | 'day' | 'hour' | 'minute' | 'second' | 'millisecond'

export type DurationParts = Record<DurationUnit, number>

export type DurationProps<TFieldValues extends FieldValues = FieldValues> = AccessibleProps & {
    name: Path<TFieldValues>
    control: Control<TFieldValues>
    units: DurationUnit[]
    label?: string
    required?: boolean
    info?: string
}
