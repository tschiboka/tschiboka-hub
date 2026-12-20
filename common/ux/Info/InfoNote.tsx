import { BsInfoCircle, BsX } from 'react-icons/bs'
import type { InfoNoteProps } from './Info.types'
import './Info.styles.css'

/**
 * The line of guidance an i opens: a small icon and its text, the width of what it explains.
 *
 * @param props - the id the icon controls, the text to read, and the close for a line that replaces its icon.
 * @example
 * <InfoNote id={infoId} text="Between 1 and 10000 users." onClose={close} />
 */
export const InfoNote = ({ id, text, onClose }: InfoNoteProps) => (
    <p id={id} className="info-note" role="note">
        <BsInfoCircle />
        <span>{text}</span>
        {onClose && (
            <button type="button" className="info-note__close" aria-label="Close" onClick={onClose}>
                <BsX />
            </button>
        )}
    </p>
)
