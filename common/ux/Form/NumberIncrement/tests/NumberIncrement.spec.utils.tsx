import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { render } from '@testing-library/react'
import { NumberIncrement } from '..'
import { Form } from '../..'
import { Test } from '../../../Test'
import type { NumberIncrementForm } from './NumberIncrement.spec.types'
import type { NumberInputSize } from '../../NumberInput'

type NumberIncrementWrapperProps = {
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

const NumberIncrementWrapper = ({
    initial,
    min,
    max,
    size,
    disabled,
    placeholder,
    required,
    info,
    error,
}: NumberIncrementWrapperProps) => {
    const { control, setError } = useForm<NumberIncrementForm>({
        defaultValues: { value: initial },
    })
    const value = useWatch({ control, name: 'value' })

    useEffect(() => {
        if (error) setError('value', { message: error })
    }, [error, setError])

    return (
        <Form ariaLabel="NumberIncrement form">
            <Form.Fieldset>
                <NumberIncrement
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
    number: (props?: NumberIncrementWrapperProps) => render(<NumberIncrementWrapper {...props} />),
}

const getCount = () => Test.Form('NumberIncrement form').Input('Count')
const getField = () => getCount().node.closest('.number-field')
const getButton = (name: string) => Test.Form('NumberIncrement form').Button(name)

export const NumberIncrementTestUtils = { Set, getCount, getField, getButton }
