import { useState } from 'react'
import { isDefined, isNumber } from '@common-utils'
import { FormUtils } from './Form.utils'
import type { CountDraft, CountDraftOptions } from './Form.hooks.types'

/**
 * The typed half of a count field: the text in the box while it is typed, the count it stands
 * for, and the bounds that text must keep. A zero count reads as an empty box.
 *
 * @param options - the count, its handler, and the bounds the text must keep.
 * @returns the text to show, the count it stands for, the change handler and a draft reset.
 */
const useCountDraft = ({ value, onChange, min, max }: CountDraftOptions): CountDraft => {
    const [draft, setDraft] = useState<string>()

    const shown = isDefined(draft) ? draft : isNumber(value) && value !== 0 ? String(value) : ''
    const current = isDefined(draft) ? FormUtils.toCount(draft) : value

    /** Accepts text only where it stands for a count its bounds allow. */
    const handleChange = (input: HTMLInputElement) => {
        if (input.validity.badInput) return
        const text = input.value
        if (!FormUtils.isCountText(text, min, max)) return
        setDraft(text)
        onChange(FormUtils.toCount(text))
    }

    const resetDraft = () => setDraft(undefined)

    return { shown, current, handleChange, resetDraft }
}

export const FormHooks = { useCountDraft }
