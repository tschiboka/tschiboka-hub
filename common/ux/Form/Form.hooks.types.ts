import type { Optional, VoidFunction } from '@common-utils'

export type CountDraftOptions = {
    value?: Optional<number>
    onChange: (value: Optional<number>) => void
    min?: number
    max?: number
}

export type CountDraft = {
    shown: string
    current: Optional<number>
    handleChange: (input: HTMLInputElement) => void
    resetDraft: VoidFunction
}
