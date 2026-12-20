import { useId, useState } from 'react'
import { Info, InfoNote } from '../Info'
import type { FormHTMLAttributes, ReactNode } from 'react'
import type { AccessibleProps } from '../index.types'
import './Form.styles.css'

type FormProps = AccessibleProps &
    Omit<FormHTMLAttributes<HTMLFormElement>, 'className' | 'style'> & {
        children: ReactNode
        info?: string
    }

/**
 * The form element a screen's fields sit in, with an icon at its head that swaps for the form's
 * own guidance, closed by its ×.
 *
 * @param props - what the element is given.
 * @example
 * <Form ariaLabel="Login">
 *     <Form.Input name="email" control={control} type="email" />
 * </Form>
 */
export const Form = ({ children, ariaLabel, info, className, style, ...rest }: FormProps) => {
    const [isInfoOpen, setIsInfoOpen] = useState(false)
    const infoId = useId()

    return (
        <form aria-label={ariaLabel} className={className} style={style} {...rest}>
            {info && (
                <div className={isInfoOpen ? 'form-info form-info--open' : 'form-info'}>
                    {isInfoOpen ? (
                        <InfoNote id={infoId} text={info} onClose={() => setIsInfoOpen(false)} />
                    ) : (
                        <Info
                            isOpen={isInfoOpen}
                            controls={infoId}
                            onToggle={() => setIsInfoOpen(!isInfoOpen)}
                        />
                    )}
                </div>
            )}
            {children}
        </form>
    )
}
