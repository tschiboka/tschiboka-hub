import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { render } from '@testing-library/react'
import { Duration } from '..'
import { Form } from '../..'
import type { DurationForm } from './Duration.spec.types'
import type { DurationUnit } from '..'

type DurationWrapperProps = {
    units?: DurationUnit[]
    initial?: number
    error?: string
    disabled?: boolean
    required?: boolean
    info?: string
}

const DurationWrapper = ({
    units = ['day', 'hour', 'minute'],
    initial = 0,
    error,
    disabled,
    required,
    info,
}: DurationWrapperProps) => {
    const { control, setError } = useForm<DurationForm>({ defaultValues: { value: initial } })
    const value = useWatch({ control, name: 'value' })

    useEffect(() => {
        if (error) setError('value', { message: error })
    }, [error, setError])

    return (
        <Form ariaLabel="Duration form">
            <Form.Fieldset disabled={disabled}>
                <Duration
                    name="value"
                    control={control}
                    units={units}
                    label="Duration"
                    required={required}
                    info={info}
                />
            </Form.Fieldset>
            <output data-testid="total">{value}</output>
        </Form>
    )
}

const Set = {
    duration: (props?: DurationWrapperProps) => render(<DurationWrapper {...props} />),
}

export const DurationTestUtils = { Set }
