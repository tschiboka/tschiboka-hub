import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import { NumberOptions } from '..'
import { Form } from '../..'
import { Test } from '../../../Test'
import type { Optional } from '@common-utils'
import type { NumberOptionsProps } from '..'

type NumberOptionsWrapperProps = Partial<NumberOptionsProps> & {
    initial?: number
}

const NumberOptionsWrapper = ({
    initial,
    options = [0, 1, 2, 3],
    min = 0,
    max = 3,
    ...rest
}: NumberOptionsWrapperProps) => {
    const [value, setValue] = useState<Optional<number>>(initial)

    return (
        <Form ariaLabel="NumberOptions form">
            <Form.Fieldset>
                <NumberOptions
                    value={value}
                    onChange={setValue}
                    options={options}
                    label="Count"
                    min={min}
                    max={max}
                    {...rest}
                />
            </Form.Fieldset>
            <output data-testid="total">{value ?? ''}</output>
        </Form>
    )
}

const Set = {
    options: (props?: NumberOptionsWrapperProps) => render(<NumberOptionsWrapper {...props} />),
}

const getCount = () => Test.Form('NumberOptions form').Input('Count')
const getTotal = () => screen.getByTestId('total').textContent

export const NumberOptionsTestUtils = { Set, getCount, getTotal }
