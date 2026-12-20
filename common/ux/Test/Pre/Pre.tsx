import { render } from '@testing-library/react'
import { PreAccessor } from './Pre.accessor'
import { Accessor } from '../Accessor'
import { Pre as PreComponent } from '../../Pre'
import type { PreProps } from './Pre.types'

/**
 * The pre block a story draws, and the parts it shows.
 *
 * @param label - the block's aria label.
 */
export const Pre = Object.assign(
    (label: string): PreAccessor => {
        const element = Accessor.screen.getByLabelText(label)
        return new PreAccessor(element, `Pre('${label}')`)
    },
    {
        Set: {
            mock: (props: PreProps) => render(<PreComponent {...props} />),
        },
    },
)
