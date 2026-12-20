import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { render } from '@testing-library/react'
import { NumberInput } from '..'
import { Form } from '../..'
import { Test } from '../../../Test'
import type { NumberInputForm } from './NumberInput.spec.types'
import type { NumberInputSize } from '..'

type NumberInputWrapperProps = {
    initial?: number
    min?: number
    max?: number
    size?: NumberInputSize
    disabled?: boolean
    placeholder?: string
    required?: boolean
    info?: string
    error?: string
}

const NumberInputWrapper = ({
    initial,
    min,
    max,
    size,
    disabled,
    placeholder,
    required,
    info,
    error,
}: NumberInputWrapperProps) => {
    const { control, setError } = useForm<NumberInputForm>({
        defaultValues: { value: initial },
    })
    const value = useWatch({ control, name: 'value' })

    useEffect(() => {
        if (error) setError('value', { message: error })
    }, [error, setError])

    return (
        <Form ariaLabel="NumberInput form">
            <Form.Fieldset>
                <NumberInput
                    name="value"
                    control={control}
                    label="Count"
                    min={min}
                    max={max}
                    size={size}
                    disabled={disabled}
                    placeholder={placeholder}
                    required={required}
                    info={info}
                />
            </Form.Fieldset>
            <output data-testid="total">{value}</output>
        </Form>
    )
}

const Set = {
    number: (props?: NumberInputWrapperProps) => render(<NumberInputWrapper {...props} />),
}

const getCount = () => Test.Form('NumberInput form').Input('Count')
const getField = () => getCount().node.closest('.number-field')

export const NumberInputTestUtils = { Set, getCount, getField }
