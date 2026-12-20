import { Form as FormElement } from './Form'
import { Input } from './Input'
import { Label } from './Label'
import { TextArea } from './TextArea'
import { SearchInput } from './SearchInput'
import { RadioButton } from './RadioButton'
import { RadioGroup } from './RadioGroup'
import { Checkbox } from './Checkbox'
import { Button } from './Button'
import { ButtonGroup } from './ButtonGroup'
import { Fieldset } from './Fieldset'
import { DateInput } from './DateInput'
import { Duration } from './Duration'
import { FieldArray } from './FieldArray'
import { NumberInput } from './NumberInput'
import { NumberIncrement } from './NumberIncrement'
import { NumberOptions } from './NumberOptions'
import { Separator } from './Separator'
import { SubmitErrorMessage } from './SubmitErrorMessage'

export { DateInputUtils } from './DateInput'
export { DurationUtils } from './Duration'

export const Form = Object.assign(FormElement, {
    Button,
    ButtonGroup,
    Checkbox,
    DateInput,
    Duration,
    FieldArray,
    Fieldset,
    Input,
    Label,
    NumberInput,
    NumberIncrement,
    NumberOptions,
    RadioButton,
    RadioGroup,
    SearchInput,
    Separator,
    SubmitErrorMessage,
    TextArea,
})

export type { DurationUnit } from './Duration'
export type { SearchInputOption } from './SearchInput'
export type { FieldValues } from './Form.types'
