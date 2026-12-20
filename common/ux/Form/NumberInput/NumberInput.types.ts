import type { Control, Path } from 'react-hook-form'
import type { FieldValues } from '../Form.types'
import type { AccessibleProps } from '../../index.types'

export type NumberInputSize = 'sm' | 'md' | 'lg'

export type NumberInputProps<TFieldValues extends FieldValues = FieldValues> = AccessibleProps & {
    name: Path<TFieldValues>
    control: Control<TFieldValues>
    label?: string
    required?: boolean
    info?: string
    min?: number
    max?: number
    size?: NumberInputSize
    disabled?: boolean
    placeholder?: string
}
