import type { Optional } from '@common-utils'
import type { NumberInputSize } from '../NumberInput'
import type { AccessibleProps } from '../../index.types'

export type NumberOptionsProps = AccessibleProps & {
    value?: Optional<number>
    onChange: (value: Optional<number>) => void
    options: readonly number[]
    label?: string
    required?: boolean
    info?: string
    /** Names the dropdown list and its chevron, where `label` names the field. */
    optionName?: string
    min?: number
    max?: number
    size?: NumberInputSize
    disabled?: boolean
    placeholder?: string
    error?: string
}
