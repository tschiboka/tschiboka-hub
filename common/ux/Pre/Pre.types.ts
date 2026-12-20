import type { AccessibleProps } from '../index.types'

/** How large the code is drawn. */
export type PreSize = 'xs' | 'sm' | 'md' | 'lg'

/** The code itself: the snippet, its language, and whether it is coloured. */
export type PreProps = AccessibleProps & {
    content: string
    language: string
    /** Coloured by the syntax theme; false draws it plain, in the toast detail's colours. */
    isHighlighted?: boolean
    size?: PreSize
}
