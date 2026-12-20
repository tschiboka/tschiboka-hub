import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { render } from '@testing-library/react'
import { FieldArray } from '..'
import { Form } from '../..'
import { Test } from '../../../Test'
import type { FieldArrayForm } from './FieldArray.spec.types'

type FieldArrayWrapperProps = {
    initial?: string[]
    placeholder?: string
    maxLength?: number
    required?: boolean
    info?: string
    disabled?: boolean
    withoutDefault?: boolean
    error?: string
}

const FieldArrayWrapper = ({
    initial,
    placeholder,
    maxLength,
    required,
    info,
    disabled,
    withoutDefault,
    error,
}: FieldArrayWrapperProps) => {
    const { control, setError } = useForm<FieldArrayForm>({
        defaultValues: withoutDefault ? {} : { items: initial ?? [] },
    })
    const value = useWatch({ control, name: 'items' })

    useEffect(() => {
        if (error) setError('items', { message: error })
    }, [error, setError])

    return (
        <Form ariaLabel="FieldArray form">
            <Form.Fieldset>
                <FieldArray
                    name="items"
                    control={control}
                    label="Features"
                    required={required}
                    info={info}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    disabled={disabled}
                />
            </Form.Fieldset>
            <output data-testid="total">{value?.join(',') ?? ''}</output>
        </Form>
    )
}

const Set = {
    fieldArray: (props?: FieldArrayWrapperProps) => render(<FieldArrayWrapper {...props} />),
}

const getInput = (name: string) => Test.Form('FieldArray form').Input(name)
const getButton = (name: string) => Test.Form('FieldArray form').Button(name)

export const FieldArrayTestUtils = { Set, getInput, getButton }
