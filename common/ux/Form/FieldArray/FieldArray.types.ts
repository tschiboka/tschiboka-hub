import type { Control, Path } from 'react-hook-form'
import type { FieldValues } from '../Form.types'
import type { AccessibleProps } from '../../index.types'

export type FieldArrayProps<TFieldValues extends FieldValues = FieldValues> = AccessibleProps & {
    name: Path<TFieldValues>
    control: Control<TFieldValues>
    label?: string
    required?: boolean
    info?: string
    placeholder?: string
    maxLength?: number
    disabled?: boolean
}
