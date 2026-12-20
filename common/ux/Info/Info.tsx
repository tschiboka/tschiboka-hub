import { BsInfoCircle } from 'react-icons/bs'
import type { InfoProps } from './Info.types'
import './Info.styles.css'

/**
 * The small i beside a label that opens the explanation it controls on click.
 *
 * @param props - whether it is open, the line it controls, and the toggle.
 * @example
 * <Info isOpen={isInfoOpen} controls={infoId} onToggle={() => setIsInfoOpen(!isInfoOpen)} />
 */
export const Info = ({ controls, isOpen, onToggle, ariaLabel }: InfoProps) => (
    <button
        type="button"
        className="info"
        aria-label={ariaLabel ?? 'More information'}
        aria-expanded={isOpen}
        aria-controls={controls}
        onClick={onToggle}
    >
        <BsInfoCircle />
    </button>
)
