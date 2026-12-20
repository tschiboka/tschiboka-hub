import { useForm } from 'react-hook-form'
import { render } from '@testing-library/react'
import { RadioGroup } from '..'
import { Form } from '../..'
import { RadioButton } from '../../RadioButton'

const RadioGroupWrapper = ({ error, info }: { error?: string; info?: string }) => {
    const { control } = useForm<{ toggle: boolean }>({ defaultValues: { toggle: false } })

    return (
        <Form ariaLabel="Radio form">
            <RadioGroup label="Plan" htmlFor="plan" info={info} error={error}>
                <RadioButton
                    name="toggle"
                    control={control}
                    value={false}
                    onChange={() => undefined}
                />
                <RadioButton
                    name="toggle"
                    control={control}
                    value={true}
                    onChange={() => undefined}
                />
            </RadioGroup>
        </Form>
    )
}

const Set = {
    radioGroup: (props?: { error?: string; info?: string }) =>
        render(<RadioGroupWrapper {...props} />),
}

export const RadioGroupTestUtils = { Set }
