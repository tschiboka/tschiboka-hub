import { Test } from '@common-ux/Test'
import type { PreProps } from '../Pre.types'

const LABEL = 'test-pre'

/** Renders one pre block and hands back the accessor that reads it. */
const renderPre = (props: PreProps) => {
    const ariaLabel = props.ariaLabel ?? LABEL
    Test.Pre.Set.mock({ ...props, ariaLabel })
    return Test.Pre(ariaLabel)
}

export const PreTestUtils = { LABEL, renderPre }
