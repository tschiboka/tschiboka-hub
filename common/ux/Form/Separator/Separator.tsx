import type { AccessibleProps } from '../../index.types'
import '../Form.styles.css'

/**
 * A thin rule dividing one group of fields from the next.
 *
 * @param props - what the element is given.
 * @example
 * <Separator />
 */
export const Separator = ({ ariaLabel, className, style }: AccessibleProps) => (
    <hr aria-label={ariaLabel} className={className ?? 'form-separator'} style={style} />
)
