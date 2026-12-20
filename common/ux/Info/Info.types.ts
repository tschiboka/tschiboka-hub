import type { VoidFunction } from '@common-utils'

export type InfoProps = {
    controls: string
    isOpen: boolean
    onToggle: VoidFunction
    ariaLabel?: string
}

export type InfoNoteProps = {
    id: string
    text: string
    onClose?: VoidFunction
}
