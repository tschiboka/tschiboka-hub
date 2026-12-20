/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Code, CodeText, Form, Heading, Main, Paragraph, Section } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { FormsCode } from './Forms.code'
import { FormsConstants } from './Forms.constants'
import { FormsDefaults } from './Forms.defaults'
import { FormsOptions } from './Forms.options'
import { AllFieldsDemo, AllFieldsInfoDemo } from './Forms.demos'
import { StoryNav } from '../StoryNav'
import type { DemoForm } from './Forms.types'

type FormsProps = { path: string }

/**
 * The form story: every field the library offers, bound and validated.
 *
 * @param props - the page's path, which the story shell takes.
 * @example
 * <Forms path={path} />
 */
export const Forms = ({ path }: FormsProps) => {
    const { defaults } = FormsDefaults
    const { frameworkOptions } = FormsOptions
    const { control, setValue } = useForm<DemoForm>({ defaultValues: defaults })
    const [revealPassword, setRevealPassword] = useState(false)

    const {
        control: errorControl,
        setError,
        setValue: setErrorValue,
    } = useForm<DemoForm>({ defaultValues: defaults })

    const {
        control: errorFilledControl,
        setError: setErrorFilled,
        setValue: setErrorFilledValue,
    } = useForm<DemoForm>({
        defaultValues: {
            ...defaults,
            name: 'John Doe',
            email: 'john@example.com',
            password: 'short',
            dob: '2010-11-30',
            dobNative: '2010-11-30',
            bio: 'A short bio',
            role: 'admin',
            terms: true,
            framework: 'React',
            language: 'TypeScript',
            duration: FormsConstants.durationTotals.thirtyMinutes,
            count: 42,
            seats: 25,
            guests: 3,
            features: ['alpha', 'beta'],
        },
    })

    const { control: disabledControl } = useForm<DemoForm>({
        defaultValues: defaults,
    })

    const { control: disabledFilledControl } = useForm<DemoForm>({
        defaultValues: {
            ...defaults,
            name: 'John Doe',
            email: 'john@example.com',
            password: 'mypassword123',
            dob: '1990-05-15',
            dobNative: '1990-05-15',
            bio: 'A disabled text area',
            role: 'admin',
            terms: true,
            framework: 'React',
            language: 'TypeScript',
            duration: FormsConstants.durationTotals.thirtyMinutes,
            count: 42,
            seats: 25,
            guests: 3,
            features: ['alpha', 'beta'],
        },
    })

    const { control: filledControl, setValue: setFilledValue } = useForm<DemoForm>({
        defaultValues: {
            ...defaults,
            name: 'John Doe',
            email: 'john@example.com',
            password: 'mypassword123',
            dob: '1990-05-15',
            dobNative: '1990-05-15',
            bio: 'Full stack developer with 5 years of experience.',
            role: 'admin',
            terms: true,
            framework: 'React',
            language: 'TypeScript',
            duration: FormsConstants.durationTotals.thirtyMinutes,
            count: 42,
            seats: 25,
            guests: 3,
            features: ['alpha', 'beta'],
        },
    })

    const { control: numberOptionsControl } = useForm<DemoForm>({
        defaultValues: { ...defaults, count: 10 },
    })

    const { control: numberIncrementControl } = useForm<DemoForm>({
        defaultValues: { ...defaults, guests: 3 },
    })

    useEffect(() => {
        setError('name', { message: 'Name is required' })
        setError('email', { message: 'Invalid email format' })
        setError('password', { message: 'Must be at least 8 characters' })
        setError('bio', { message: 'Bio must not exceed 200 characters' })
        setError('dob', { message: 'Date of birth is required' })
        setError('dobNative', { message: 'Date is required' })
        setError('role', { message: 'Please select a role' })
        setError('terms', { message: 'You must agree' })
        setError('framework', { message: 'Please select a framework' })
        setError('language', { message: 'Please select a language' })
        setError('duration', { message: 'Duration must be at least 30 minutes' })
        setError('count', { message: 'Must be at least 1' })
        setError('seats', { message: 'Please choose a count' })
        setError('guests', { message: 'Must be at least 1' })
        setError('features', { message: 'Add at least one feature' })

        setErrorFilled('name', { message: 'Name already taken' })
        setErrorFilled('email', { message: 'Invalid email format' })
        setErrorFilled('password', { message: 'Too weak' })
        setErrorFilled('bio', { message: 'Contains forbidden words' })
        setErrorFilled('dob', { message: 'Must be over 18' })
        setErrorFilled('dobNative', { message: 'Must be over 18' })
        setErrorFilled('role', { message: 'Admin not allowed' })
        setErrorFilled('terms', { message: 'Cannot proceed' })
        setErrorFilled('framework', { message: 'Unsupported framework' })
        setErrorFilled('language', { message: 'Unsupported language' })
        setErrorFilled('duration', { message: 'Duration exceeds the maximum' })
        setErrorFilled('count', { message: 'Exceeds the maximum' })
        setErrorFilled('seats', { message: 'This count is not allowed' })
        setErrorFilled('guests', { message: 'Too many guests' })
        setErrorFilled('features', { message: 'Duplicate feature' })
    }, [setError, setErrorFilled])

    return (
        <Screen
            title="tschiboka | Forms"
            path={path}
            variant="app"
            pageName="Projects"
            sideMenu={<PageSideMenu />}
            hasContentNavigator
        >
            <Main>
                <StoryNav />
                <Heading as="h1">Form</Heading>
                <Paragraph>
                    The <CodeText>Form</CodeText> namespace groups all form-related primitives.
                    Every controlled component integrates with <CodeText>react-hook-form</CodeText>{' '}
                    via <CodeText>Controller</CodeText>, accepting a <CodeText>control</CodeText>{' '}
                    object and a <CodeText>name</CodeText> to bind to form state. All components
                    also accept <CodeText>ariaLabel</CodeText>, <CodeText>className</CodeText> and{' '}
                    <CodeText>style</CodeText>.
                </Paragraph>
                <Section>
                    <Heading as="h2" id="layout">
                        Layout
                    </Heading>
                    <Paragraph>
                        Structural components that define form layout: <CodeText>Form</CodeText>{' '}
                        wraps the entire form, <CodeText>Form.Fieldset</CodeText> groups a label
                        with its input, and <CodeText>Form.Label</CodeText> provides a styled label
                        element.
                    </Paragraph>
                    <Heading as="h3">Form</Heading>
                    <Paragraph>
                        A thin wrapper around <CodeText>&lt;form&gt;</CodeText> that forwards all
                        native attributes and applies neumorphic panel styling.
                    </Paragraph>
                    <Code language="tsx" content={FormsCode.Layout.form} />
                    <Heading as="h3">Form.Fieldset</Heading>
                    <Paragraph>
                        Groups a label and input together. The label floats above the fieldset
                        border and highlights on focus-within.
                    </Paragraph>
                    <Code language="tsx" content={FormsCode.Layout.fieldset} />
                    <Heading as="h3">Fieldset legend</Heading>
                    <Paragraph>
                        Give <CodeText>Form.Fieldset</CodeText> a <CodeText>label</CodeText> and it
                        names the whole group with a small legend, sized and coloured like a section
                        header. Fieldsets nest inside it.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Well">
                        <Form.Fieldset label="Users">
                            <Form.Fieldset>
                                <Form.Label for="name">Name</Form.Label>
                                <Form.Input name="name" control={control} type="text" />
                            </Form.Fieldset>
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Layout.legend} />
                    <Heading as="h3">Form.Label</Heading>
                    <Paragraph>
                        A styled <CodeText>&lt;label&gt;</CodeText> with a <CodeText>for</CodeText>{' '}
                        prop (mapped to <CodeText>htmlFor</CodeText>). Turns accent when its
                        fieldset is focused.
                    </Paragraph>
                    <Code language="tsx" content={FormsCode.Layout.label} />
                    <Heading as="h3">Required fields</Heading>
                    <Paragraph>
                        Any field that draws its own label — and <CodeText>Form.Label</CodeText>{' '}
                        itself — takes <CodeText>required</CodeText> and wears a small star after
                        its name.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Required demo">
                        <Form.Fieldset label="Users">
                            <Form.Fieldset>
                                <Form.Label for="name" required>
                                    Name
                                </Form.Label>
                                <Form.Input name="name" control={control} type="text" />
                            </Form.Fieldset>
                            <Form.Fieldset>
                                <Form.NumberIncrement
                                    name="guests"
                                    control={numberIncrementControl}
                                    label="Guests"
                                    required
                                    min={1}
                                    max={100}
                                />
                            </Form.Fieldset>
                            <Form.Fieldset>
                                <Form.FieldArray
                                    name="features"
                                    control={filledControl}
                                    label="Features"
                                    required
                                    placeholder="feature-name"
                                />
                            </Form.Fieldset>
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Layout.required} />
                    <Heading as="h3">Field info</Heading>
                    <Paragraph>
                        <CodeText>Form</CodeText>, <CodeText>Form.Fieldset</CodeText>, a field that
                        draws its own label and <CodeText>Form.Label</CodeText> all take an optional{' '}
                        <CodeText>info</CodeText>: a small <CodeText>i</CodeText> whose line opens
                        on click. The form's own <CodeText>i</CodeText> sits at its head and swaps
                        for a line with a close button.
                    </Paragraph>
                    <Form
                        autoComplete="off"
                        ariaLabel="Info demo"
                        info="Settings apply to every visitor until they are saved. Every open session picks a change up on its next request."
                    >
                        <Form.Fieldset
                            label="Users"
                            info="Who may join the app. Members are counted against the maximum set below, and invitations already sent still go through."
                        >
                            <Form.Fieldset>
                                <Form.Label
                                    for="name"
                                    info="Shown on the profile and in mentions. Between 3 and 30 characters, letters and spaces only."
                                >
                                    Name
                                </Form.Label>
                                <Form.Input name="name" control={control} type="text" />
                            </Form.Fieldset>
                            <Form.Fieldset>
                                <Controller
                                    name="count"
                                    control={numberOptionsControl}
                                    render={({ field, fieldState }) => (
                                        <Form.NumberOptions
                                            value={field.value}
                                            onChange={field.onChange}
                                            options={FormsConstants.numberOptions}
                                            label="Max users"
                                            min={1}
                                            max={10000}
                                            placeholder="0"
                                            info="How many accounts may exist at once. Lowering it below the current count does not remove anyone already registered."
                                            error={fieldState.error?.message}
                                        />
                                    )}
                                />
                            </Form.Fieldset>
                            <Form.Fieldset>
                                <Form.NumberInput
                                    name="seats"
                                    control={control}
                                    label="Seats"
                                    min={1}
                                    max={50}
                                    placeholder="0"
                                    info="Between 1 and 50. Seats are billed monthly and can be lowered at any time."
                                />
                            </Form.Fieldset>
                            <Form.Fieldset>
                                <Form.NumberIncrement
                                    name="guests"
                                    control={numberIncrementControl}
                                    label="Guests"
                                    info="Between 1 and 100. Guests see the same screens as members but cannot change settings or invite anyone else."
                                    min={1}
                                    max={100}
                                />
                            </Form.Fieldset>
                            <Form.Fieldset>
                                <Form.FieldArray
                                    name="features"
                                    control={filledControl}
                                    label="Features"
                                    info="Each name is 5 to 20 characters and must be unique. Features are listed in the order they are added."
                                    placeholder="feature-name"
                                />
                            </Form.Fieldset>
                        </Form.Fieldset>
                        <Form.Fieldset
                            label="Sessions"
                            info="Applies to every session once it is renewed. Sessions already open keep the values they started with."
                        >
                            <Form.Fieldset>
                                <Form.Duration
                                    name="duration"
                                    control={control}
                                    units={FormsConstants.durationUnits.token}
                                    label="Token expiry"
                                    info="Counted from the last request the session made. A value of 0 ends the session immediately."
                                />
                            </Form.Fieldset>
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Layout.info} />
                    <Heading as="h3">Form.Separator</Heading>
                    <Paragraph>
                        A thin rule dividing one group of fields from the next, lined up with the
                        fieldsets around it.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Separator demo">
                        <Form.Fieldset label="Users">
                            <Form.Fieldset>
                                <Form.NumberInput
                                    name="count"
                                    control={control}
                                    label="Max users"
                                    min={1}
                                    max={10000}
                                    placeholder="0"
                                />
                            </Form.Fieldset>
                        </Form.Fieldset>
                        <Form.Separator />
                        <Form.Fieldset label="Sessions">
                            <Form.Fieldset>
                                <Form.Duration
                                    name="duration"
                                    control={control}
                                    units={FormsConstants.durationUnits.token}
                                    label="Session token expiry"
                                />
                            </Form.Fieldset>
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Layout.separator} />
                </Section>
                {/* --- TEXT INPUTS --- */}
                <Section>
                    <Heading as="h2" id="text-inputs">
                        Text Inputs
                    </Heading>
                    <Paragraph>
                        <CodeText>Form.Input</CodeText> supports multiple types.{' '}
                        <CodeText>Form.TextArea</CodeText> provides a multi-line variant with
                        optional character counter.
                    </Paragraph>
                    <Heading as="h3">Text</Heading>
                    <Form autoComplete="off" ariaLabel="Text input demo">
                        <Form.Fieldset>
                            <Form.Label for="name">Name</Form.Label>
                            <Form.Input
                                name="name"
                                control={control}
                                type="text"
                                placeholder="Enter name..."
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.TextInputs.text} />
                    <Heading as="h3">Email</Heading>
                    <Form autoComplete="off" ariaLabel="Email input demo">
                        <Form.Fieldset>
                            <Form.Label for="email">Email</Form.Label>
                            <Form.Input
                                name="email"
                                control={control}
                                type="email"
                                autoComplete="email"
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.TextInputs.email} />
                    <Heading as="h3">Password</Heading>
                    <Paragraph>
                        Set <CodeText>addRevealPasswordIcon</CodeText> to show a toggle eye icon.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Password input demo">
                        <Form.Fieldset>
                            <Form.Label for="password">Password</Form.Label>
                            <Form.Input
                                name="password"
                                control={control}
                                type="password"
                                autoComplete="one-time-code"
                                addRevealPasswordIcon
                                revealPassword={revealPassword}
                                setRevealPassword={setRevealPassword}
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.TextInputs.password} />
                    <Heading as="h3">Number</Heading>
                    <Form autoComplete="off" ariaLabel="Number input demo">
                        <Form.Fieldset>
                            <Form.Label for="age">Age</Form.Label>
                            <Form.Input name="age" control={control} type="number" />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.TextInputs.number} />
                    <Heading as="h3">TextArea</Heading>
                    <Paragraph>
                        Set <CodeText>maxLength</CodeText> to show a live character counter.{' '}
                        <CodeText>rows</CodeText> defaults to 3.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="TextArea demo">
                        <Form.Fieldset>
                            <Form.Label for="bio">Bio</Form.Label>
                            <Form.TextArea
                                name="bio"
                                control={control}
                                placeholder="Tell us about yourself..."
                            />
                        </Form.Fieldset>
                        <Form.Fieldset>
                            <Form.Label for="description">Description</Form.Label>
                            <Form.TextArea
                                name="description"
                                control={control}
                                placeholder="Describe the item..."
                                maxLength={255}
                                rows={5}
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.TextInputs.textarea} />
                    <Code language="tsx" content={FormsCode.TextInputs.textareaMax} />
                    <Code language="tsx" content={FormsCode.TextInputs.types} />
                </Section>
                {/* --- DATE PICKERS --- */}
                <Section>
                    <Heading as="h2" id="date-pickers">
                        Date Pickers
                    </Heading>
                    <Paragraph>
                        Two date options: the native browser <CodeText>type="date"</CodeText> input
                        (limited styling) and the custom <CodeText>Form.DateInput</CodeText> with a
                        full calendar popup.
                    </Paragraph>
                    <Heading as="h3">Native Date</Heading>
                    <Form autoComplete="off" ariaLabel="Native date demo">
                        <Form.Fieldset>
                            <Form.Label for="dob">Date of Birth</Form.Label>
                            <Form.Input name="dob" control={control} type="date" />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.DatePickers.native} />
                    <Heading as="h3">Custom DateInput</Heading>
                    <Paragraph>
                        Full-featured calendar picker with text mask, keyboard navigation,
                        year/month quick-pick, and viewport-aware flip.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Custom date demo">
                        <Form.Fieldset>
                            <Form.Label for="dob">Date of Birth</Form.Label>
                            <Form.DateInput name="dob" control={control} />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.DatePickers.custom} />
                    <Code language="tsx" content={FormsCode.DatePickers.customWithMinMax} />
                    <Code language="tsx" content={FormsCode.DatePickers.features} />
                </Section>
                {/* --- NUMBER INPUT --- */}
                <Section>
                    <Heading as="h2" id="number-input">
                        NumberInput
                    </Heading>
                    <Paragraph>
                        <CodeText>Form.NumberInput</CodeText> takes whole numbers only, held inside
                        its bounds as the reader types, with no spinner arrows. It comes in three
                        sizes, <CodeText>md</CodeText> by default.
                    </Paragraph>
                    <Heading as="h3">Basic</Heading>
                    <Paragraph>
                        With <CodeText>min</CodeText> and <CodeText>max</CodeText> set, the field
                        refuses anything outside them.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="NumberInput basic demo">
                        <Form.Fieldset>
                            <Form.NumberInput
                                name="count"
                                control={control}
                                label="Max users"
                                min={1}
                                max={10000}
                                placeholder="0"
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.NumberInput.basic} />
                    <Heading as="h3">Sizes</Heading>
                    <Paragraph>
                        <CodeText>sm</CodeText>, <CodeText>md</CodeText>, <CodeText>lg</CodeText>.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="NumberInput sizes demo">
                        <Form.Fieldset>
                            <Form.NumberInput
                                name="count"
                                control={control}
                                label="Small"
                                size="sm"
                                min={0}
                                max={99}
                            />
                        </Form.Fieldset>
                        <Form.Fieldset>
                            <Form.NumberInput
                                name="count"
                                control={control}
                                label="Medium"
                                min={0}
                                max={99}
                            />
                        </Form.Fieldset>
                        <Form.Fieldset>
                            <Form.NumberInput
                                name="count"
                                control={control}
                                label="Large"
                                size="lg"
                                min={0}
                                max={99}
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.NumberInput.sizes} />
                    <Heading as="h3">Disabled</Heading>
                    <Form autoComplete="off" ariaLabel="NumberInput disabled demo">
                        <Form.Fieldset>
                            <Form.NumberInput
                                name="count"
                                control={filledControl}
                                label="Disabled"
                                min={0}
                                max={99}
                                disabled
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.NumberInput.disabled} />
                </Section>
                {/* --- NUMBER OPTIONS --- */}
                <Section>
                    <Heading as="h2" id="number-options">
                        NumberOptions
                    </Heading>
                    <Paragraph>
                        <CodeText>Form.NumberOptions</CodeText> is the same count box with a
                        dropdown of allowed counts: the value is the caller's, so a{' '}
                        <CodeText>Controller</CodeText> binds it to the form. A count can be typed
                        or picked from the chevron's list.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="NumberOptions demo">
                        <Form.Fieldset>
                            <Controller
                                name="count"
                                control={numberOptionsControl}
                                render={({ field, fieldState }) => (
                                    <Form.NumberOptions
                                        value={field.value}
                                        onChange={field.onChange}
                                        options={FormsConstants.numberOptions}
                                        label="Max users"
                                        min={1}
                                        max={10000}
                                        placeholder="0"
                                        error={fieldState.error?.message}
                                    />
                                )}
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.NumberOptions.basic} />
                </Section>
                {/* --- NUMBER INCREMENT --- */}
                <Section>
                    <Heading as="h2" id="number-increment">
                        NumberIncrement
                    </Heading>
                    <Paragraph>
                        <CodeText>Form.NumberIncrement</CodeText> is the count box with a minus and
                        a plus beside it: each button steps the count by one and goes dead on the
                        bound it would cross.
                    </Paragraph>
                    <Heading as="h3">Basic</Heading>
                    <Form autoComplete="off" ariaLabel="NumberIncrement basic demo">
                        <Form.Fieldset>
                            <Form.NumberIncrement
                                name="guests"
                                control={numberIncrementControl}
                                label="Guests"
                                min={1}
                                max={100}
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.NumberIncrement.basic} />
                    <Heading as="h3">Sizes</Heading>
                    <Paragraph>
                        <CodeText>sm</CodeText>, <CodeText>md</CodeText>, <CodeText>lg</CodeText>.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="NumberIncrement sizes demo">
                        <Form.Fieldset>
                            <Form.NumberIncrement
                                name="guests"
                                control={numberIncrementControl}
                                label="Small"
                                size="sm"
                                min={0}
                                max={99}
                            />
                        </Form.Fieldset>
                        <Form.Fieldset>
                            <Form.NumberIncrement
                                name="guests"
                                control={numberIncrementControl}
                                label="Medium"
                                min={0}
                                max={99}
                            />
                        </Form.Fieldset>
                        <Form.Fieldset>
                            <Form.NumberIncrement
                                name="guests"
                                control={numberIncrementControl}
                                label="Large"
                                size="lg"
                                min={0}
                                max={99}
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.NumberIncrement.sizes} />
                    <Heading as="h3">Disabled</Heading>
                    <Form autoComplete="off" ariaLabel="NumberIncrement disabled demo">
                        <Form.Fieldset>
                            <Form.NumberIncrement
                                name="guests"
                                control={numberIncrementControl}
                                label="Disabled"
                                min={0}
                                max={99}
                                disabled
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.NumberIncrement.disabled} />
                </Section>
                {/* --- DURATION --- */}
                <Section>
                    <Heading as="h2" id="duration">
                        Duration
                    </Heading>
                    <Paragraph>
                        <CodeText>Form.Duration</CodeText> splits a millisecond total across the
                        units it is allowed to use, adding them back up as the reader types. Units
                        run from year (365 days) down to millisecond, with month fixed at 30 days.
                    </Paragraph>
                    <Heading as="h3">All Units</Heading>
                    <Paragraph>Every unit allowed, starting from zero.</Paragraph>
                    <Form autoComplete="off" ariaLabel="Duration all units demo">
                        <Form.Fieldset>
                            <Form.Duration
                                name="duration"
                                control={control}
                                units={FormsConstants.durationUnits.all}
                                label="All units"
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Duration.all} />
                    <Heading as="h3">Day, Hour and Minute</Heading>
                    <Paragraph>
                        The token expiry set, prefilled with 30 minutes on the filled form.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Duration token demo">
                        <Form.Fieldset>
                            <Form.Duration
                                name="duration"
                                control={filledControl}
                                units={FormsConstants.durationUnits.token}
                                label="Token expiry"
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Duration.token} />
                    <Heading as="h3">Hour and Minute</Heading>
                    <Paragraph>The hour and minute set over the same 30 minute value.</Paragraph>
                    <Form autoComplete="off" ariaLabel="Duration hour and minute demo">
                        <Form.Fieldset>
                            <Form.Duration
                                name="duration"
                                control={filledControl}
                                units={FormsConstants.durationUnits.heartbeat}
                                label="Hour and minute"
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Duration.hourMinute} />
                    <Heading as="h3">Single Unit and Style</Heading>
                    <Paragraph>
                        One unit only, with <CodeText>style</CodeText> narrowing the field.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Duration single unit demo">
                        <Form.Fieldset>
                            <Form.Duration
                                name="duration"
                                control={control}
                                units={FormsConstants.durationUnits.single}
                                label="Single unit"
                                style={{ maxWidth: '30rem' }}
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Duration.single} />
                    <Heading as="h3">Without a Label</Heading>
                    <Paragraph>
                        With no <CodeText>label</CodeText>, <CodeText>ariaLabel</CodeText> names the
                        group and prefixes each input.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Duration without label demo">
                        <Form.Fieldset>
                            <Form.Duration
                                name="duration"
                                control={control}
                                units={FormsConstants.durationUnits.heartbeat}
                                ariaLabel="Uptime"
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Duration.ariaOnly} />
                </Section>
                {/* --- SELECTION --- */}
                <Section>
                    <Heading as="h2" id="selection">
                        Selection
                    </Heading>
                    <Paragraph>
                        Components for picking from predefined options: radio buttons, checkboxes,
                        and a searchable dropdown.
                    </Paragraph>
                    <Heading as="h3">RadioButton &amp; RadioGroup</Heading>
                    <Paragraph>
                        Wrap radios in <CodeText>Form.RadioGroup</CodeText> for accessible grouping.
                        Pass string or boolean <CodeText>value</CodeText> props.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="RadioButton demo">
                        <Form.Fieldset>
                            <Form.RadioGroup label="Role" htmlFor="role">
                                <Form.RadioButton
                                    name="role"
                                    control={control}
                                    value="admin"
                                    onChange={() => undefined}
                                />
                                <Form.Label for="roleAdmin">Admin</Form.Label>
                                <Form.RadioButton
                                    name="role"
                                    control={control}
                                    value="user"
                                    onChange={() => undefined}
                                />
                                <Form.Label for="roleUser">User</Form.Label>
                            </Form.RadioGroup>
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Selection.radio} />
                    <Code language="tsx" content={FormsCode.Selection.radioBoolean} />
                    <Heading as="h3">Checkbox</Heading>
                    <Paragraph>
                        A styled checkbox with built-in label. The optional{' '}
                        <CodeText>onChange</CodeText> callback fires with the new checked state.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Checkbox demo">
                        <Form.Checkbox
                            name="terms"
                            control={control}
                            label="I agree to the terms"
                        />
                    </Form>
                    <Code language="tsx" content={FormsCode.Selection.checkbox} />
                    <Heading as="h3">SearchInput</Heading>
                    <Paragraph>
                        A filterable dropdown with <CodeText>highlightMatch</CodeText> support,
                        optional icons and colour selection. Opens on typing or clicking the toggle
                        icon.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="SearchInput demo">
                        <Form.Fieldset>
                            <Form.Label for="framework">Framework</Form.Label>
                            <Form.SearchInput
                                name="framework"
                                control={control}
                                options={frameworkOptions}
                                placeholder="Select framework"
                                highlightMatch
                                buttonIcon="arrow"
                                onSelect={(option) => setValue('framework', option.label)}
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.Selection.search} />
                    <Code language="tsx" content={FormsCode.Selection.searchIcons} />
                </Section>
                {/* --- FIELD ARRAY --- */}
                <Section>
                    <Heading as="h2" id="field-array">
                        FieldArray
                    </Heading>
                    <Paragraph>
                        <CodeText>Form.FieldArray</CodeText> grows and edits a list of names in
                        place: one row per name with its trash, and a trailing empty row whose{' '}
                        <CodeText>+</CodeText> or Enter appends what is typed.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="FieldArray demo">
                        <Form.Fieldset>
                            <Form.FieldArray
                                name="features"
                                control={filledControl}
                                label="Enabled features"
                                placeholder="feature-name"
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.FieldArray.basic} />
                    <Heading as="h3">Disabled</Heading>
                    <Form autoComplete="off" ariaLabel="FieldArray disabled demo">
                        <Form.Fieldset>
                            <Form.FieldArray
                                name="features"
                                control={filledControl}
                                label="Enabled features"
                                placeholder="feature-name"
                                disabled
                            />
                        </Form.Fieldset>
                    </Form>
                    <Code language="tsx" content={FormsCode.FieldArray.disabled} />
                </Section>
                {/* --- ACTIONS --- */}
                <Section>
                    <Heading as="h2" id="actions">
                        Actions
                    </Heading>
                    <Paragraph>
                        <CodeText>Form.Button</CodeText> renders a styled button with{' '}
                        <CodeText>primary</CodeText> (default) or <CodeText>secondary</CodeText>{' '}
                        variant. <CodeText>Form.ButtonGroup</CodeText> arranges buttons in a row
                        with consistent spacing.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Button demo">
                        <Form.ButtonGroup>
                            <Form.Button variant="secondary">Cancel</Form.Button>
                            <Form.Button type="submit">Submit</Form.Button>
                        </Form.ButtonGroup>
                    </Form>
                    <Code language="tsx" content={FormsCode.Actions.primary} />
                    <Code language="tsx" content={FormsCode.Actions.secondary} />
                    <Code language="tsx" content={FormsCode.Actions.disabled} />
                    <Code language="tsx" content={FormsCode.Actions.group} />
                </Section>
                {/* --- ALL INPUTS: EMPTY --- */}
                <Section>
                    <Heading as="h2" id="all-inputs-empty">
                        All Inputs Empty
                    </Heading>
                    <Form autoComplete="off" ariaLabel="All inputs empty">
                        <AllFieldsDemo control={control} onPick={setValue} />
                        <Form.ButtonGroup>
                            <Form.Button variant="secondary">Cancel</Form.Button>
                            <Form.Button type="submit">Submit</Form.Button>
                        </Form.ButtonGroup>
                    </Form>
                </Section>
                {/* --- ALL INPUTS: WITH VALUES --- */}
                <Section>
                    <Heading as="h2" id="all-inputs-with-values">
                        All Inputs With Values
                    </Heading>
                    <Form autoComplete="off" ariaLabel="All inputs filled">
                        <AllFieldsDemo control={filledControl} onPick={setFilledValue} />
                        <Form.ButtonGroup>
                            <Form.Button variant="secondary">Cancel</Form.Button>
                            <Form.Button type="submit">Submit</Form.Button>
                        </Form.ButtonGroup>
                    </Form>
                </Section>
                {/* --- ALL INPUTS: WITH VALUES AND INFO --- */}
                <Section>
                    <Heading as="h2" id="all-inputs-with-values-and-info">
                        All Inputs With Values And Info
                    </Heading>
                    <Paragraph>
                        The filled form again with <CodeText>info</CodeText> on every legend, label
                        and control — the reminder that a new field ships with its guidance.
                    </Paragraph>
                    <Form
                        autoComplete="off"
                        ariaLabel="All inputs with info"
                        info="Every legend, label and control here carries its own guidance — click the i to open it, and the × to close it."
                    >
                        <AllFieldsInfoDemo control={filledControl} onPick={setFilledValue} />
                        <Form.ButtonGroup>
                            <Form.Button variant="secondary">Cancel</Form.Button>
                            <Form.Button type="submit">Submit</Form.Button>
                        </Form.ButtonGroup>
                    </Form>
                </Section>
                {/* --- ERROR STATES: EMPTY --- */}
                <Section>
                    <Heading as="h2" id="error-states-empty">
                        Error States Empty
                    </Heading>
                    <Paragraph>
                        Error messages float on the input border, replacing the character counter on
                        textareas.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Error states empty">
                        <AllFieldsDemo
                            control={errorControl}
                            onPick={setErrorValue}
                            roleError="Please select a role"
                        />
                        <Form.ButtonGroup>
                            <Form.Button variant="secondary">Cancel</Form.Button>
                            <Form.Button type="submit">Submit</Form.Button>
                        </Form.ButtonGroup>
                    </Form>
                    <Code language="tsx" content={FormsCode.ErrorStates.demo} />
                </Section>
                {/* --- ERROR STATES: WITH VALUES --- */}
                <Section>
                    <Heading as="h2" id="error-states-with-values">
                        Error States With Values
                    </Heading>
                    <Form autoComplete="off" ariaLabel="Error states filled">
                        <AllFieldsDemo
                            control={errorFilledControl}
                            onPick={setErrorFilledValue}
                            roleError="Admin not allowed"
                        />
                        <Form.ButtonGroup>
                            <Form.Button variant="secondary">Cancel</Form.Button>
                            <Form.Button type="submit">Submit</Form.Button>
                        </Form.ButtonGroup>
                    </Form>
                </Section>
                {/* --- SUBMIT ERROR MESSAGE --- */}
                <Section>
                    <Heading as="h2" id="submit-error-message">
                        Submit Error Message
                    </Heading>
                    <Paragraph>
                        <CodeText>Form.SubmitErrorMessage</CodeText> renders a form-level alert
                        banner for submission feedback. Unlike field-level errors, it sits outside
                        fieldsets and communicates the overall result of a submit action via{' '}
                        <CodeText>role="alert"</CodeText>. Use the <CodeText>variant</CodeText> prop
                        to convey the type of message.
                    </Paragraph>
                    <Heading as="h3">Variants</Heading>
                    <Form autoComplete="off" ariaLabel="SubmitErrorMessage demo">
                        <Form.SubmitErrorMessage
                            text="Something went wrong. Please try again."
                            variant="error"
                        />
                        <Form.SubmitErrorMessage
                            text="Your changes have been saved successfully."
                            variant="success"
                        />
                        <Form.SubmitErrorMessage
                            text="Review the fields below before submitting."
                            variant="info"
                        />
                        <Form.SubmitErrorMessage
                            text="Session expires in 5 minutes."
                            variant="warning"
                        />
                    </Form>
                    <Code language="tsx" content={FormsCode.SubmitErrorMessage.basic} />
                    <Code language="tsx" content={FormsCode.SubmitErrorMessage.variants} />
                </Section>
                {/* --- DISABLED STATES: EMPTY --- */}
                <Section>
                    <Heading as="h2" id="disabled-states-empty">
                        Disabled States Empty
                    </Heading>
                    <Paragraph>
                        Wrap in a native <CodeText>&lt;fieldset disabled&gt;</CodeText> to disable
                        all children. Icons are not clickable and inputs show{' '}
                        <CodeText>cursor: not-allowed</CodeText>.
                    </Paragraph>
                    <Form autoComplete="off" ariaLabel="Disabled states empty">
                        <AllFieldsDemo
                            control={disabledControl}
                            onPick={() => undefined}
                            disabled
                        />
                        <Form.ButtonGroup>
                            <Form.Button variant="secondary" disabled>
                                Cancel
                            </Form.Button>
                            <Form.Button disabled>Submit</Form.Button>
                        </Form.ButtonGroup>
                    </Form>
                    <Code language="tsx" content={FormsCode.DisabledStates.demo} />
                </Section>
                {/* --- DISABLED STATES: WITH VALUES --- */}
                <Section>
                    <Heading as="h2" id="disabled-states-with-values">
                        Disabled States With Values
                    </Heading>
                    <Form autoComplete="off" ariaLabel="Disabled states filled">
                        <AllFieldsDemo
                            control={disabledFilledControl}
                            onPick={() => undefined}
                            disabled
                        />
                        <Form.ButtonGroup>
                            <Form.Button variant="secondary" disabled>
                                Cancel
                            </Form.Button>
                            <Form.Button disabled>Submit</Form.Button>
                        </Form.ButtonGroup>
                    </Form>
                </Section>
            </Main>
        </Screen>
    )
}
