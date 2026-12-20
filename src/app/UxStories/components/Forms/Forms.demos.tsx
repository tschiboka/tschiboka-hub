import { useState } from 'react'
import { Controller } from 'react-hook-form'
import { Form } from '@common-ux'
import { FormsConstants } from './Forms.constants'
import { FormsOptions } from './Forms.options'
import type { Control, UseFormSetValue } from 'react-hook-form'
import type { DemoForm } from './Forms.types'

type AllFieldsDemoProps = {
    control: Control<DemoForm>
    onPick: UseFormSetValue<DemoForm>
    disabled?: boolean
    roleError?: string
}

/**
 * Every field the library offers, grouped by kind with a legend and a rule between each group.
 *
 * @param props - the form control, the pick handler, and the disabled and error states.
 * @example
 * <AllFieldsDemo control={control} onPick={setValue} />
 */
export const AllFieldsDemo = ({ control, onPick, disabled, roleError }: AllFieldsDemoProps) => {
    const [isRevealed, setIsRevealed] = useState(false)

    return (
        <>
            <Form.Fieldset label="Text" disabled={disabled}>
                <Form.Fieldset disabled={disabled}>
                    <Form.Label for="name" required>
                        Name
                    </Form.Label>
                    <Form.Input
                        name="name"
                        control={control}
                        type="text"
                        placeholder="Enter name..."
                    />
                </Form.Fieldset>
                <Form.Fieldset disabled={disabled}>
                    <Form.Label for="email" required>
                        Email
                    </Form.Label>
                    <Form.Input
                        name="email"
                        control={control}
                        type="email"
                        autoComplete="one-time-code"
                        placeholder="Enter email..."
                    />
                </Form.Fieldset>
                <Form.Fieldset disabled={disabled}>
                    <Form.Label for="password" required>
                        Password
                    </Form.Label>
                    <Form.Input
                        name="password"
                        control={control}
                        type="password"
                        autoComplete="one-time-code"
                        placeholder="Enter password..."
                        addRevealPasswordIcon
                        revealPassword={isRevealed}
                        setRevealPassword={setIsRevealed}
                    />
                </Form.Fieldset>
                <Form.Fieldset disabled={disabled}>
                    <Form.Label for="bio">Bio</Form.Label>
                    <Form.TextArea
                        name="bio"
                        control={control}
                        placeholder="Tell us about yourself..."
                        maxLength={200}
                    />
                </Form.Fieldset>
                <Form.Fieldset disabled={disabled}>
                    <Form.FieldArray
                        name="features"
                        control={control}
                        label="Features"
                        required
                        placeholder="feature-name"
                        disabled={disabled}
                    />
                </Form.Fieldset>
            </Form.Fieldset>
            <Form.Separator />
            <Form.Fieldset label="Numbers" disabled={disabled}>
                <Form.Fieldset disabled={disabled}>
                    <Form.NumberInput
                        name="count"
                        control={control}
                        label="Max users"
                        required
                        min={1}
                        max={10000}
                        placeholder="0"
                    />
                </Form.Fieldset>
                <Form.Fieldset disabled={disabled}>
                    <Controller
                        name="seats"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Form.NumberOptions
                                value={field.value}
                                onChange={field.onChange}
                                options={FormsConstants.numberOptions}
                                label="Seats"
                                required
                                min={1}
                                max={10000}
                                placeholder="0"
                                disabled={disabled}
                                error={fieldState.error?.message}
                            />
                        )}
                    />
                </Form.Fieldset>
                <Form.Fieldset disabled={disabled}>
                    <Form.NumberIncrement
                        name="guests"
                        control={control}
                        label="Guests"
                        required
                        min={1}
                        max={100}
                        placeholder="0"
                        disabled={disabled}
                    />
                </Form.Fieldset>
                <Form.Fieldset disabled={disabled}>
                    <Form.Duration
                        name="duration"
                        control={control}
                        units={FormsConstants.durationUnits.token}
                        label="Duration"
                        required
                    />
                </Form.Fieldset>
            </Form.Fieldset>
            <Form.Separator />
            <Form.Fieldset label="Dates" disabled={disabled}>
                <Form.Fieldset disabled={disabled}>
                    <Form.Label for="dob" required>
                        Date of Birth
                    </Form.Label>
                    <Form.DateInput name="dob" control={control} />
                </Form.Fieldset>
                <Form.Fieldset disabled={disabled}>
                    <Form.Label for="dobNative">Date (Native)</Form.Label>
                    <Form.Input name="dobNative" control={control} type="date" />
                </Form.Fieldset>
            </Form.Fieldset>
            <Form.Separator />
            <Form.Fieldset label="Choices" disabled={disabled}>
                <Form.Fieldset disabled={disabled}>
                    <Form.RadioGroup label="Role" htmlFor="role" error={roleError}>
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
                <Form.Fieldset disabled={disabled}>
                    <Form.Checkbox name="terms" control={control} label="I agree to the terms" />
                </Form.Fieldset>
                <Form.Fieldset disabled={disabled}>
                    <Form.Label for="framework" required>
                        Framework
                    </Form.Label>
                    <Form.SearchInput
                        name="framework"
                        control={control}
                        options={FormsOptions.frameworkOptions}
                        placeholder="Select framework"
                        buttonIcon="arrow"
                        onSelect={(option) => onPick('framework', option.label)}
                    />
                </Form.Fieldset>
                <Form.Fieldset disabled={disabled}>
                    <Form.Label for="language">Language</Form.Label>
                    <Form.SearchInput
                        name="language"
                        control={control}
                        options={FormsOptions.languageOptions}
                        placeholder="Search language"
                        highlightMatch
                        onSelect={(option) => onPick('language', option.label)}
                    />
                </Form.Fieldset>
            </Form.Fieldset>
        </>
    )
}

/**
 * The filled form again, this time with guidance on every legend, label and control, so a new
 * field can be checked against the whole set.
 *
 * @param props - the form control and the pick handler.
 * @example
 * <AllFieldsInfoDemo control={control} onPick={setValue} />
 */
export const AllFieldsInfoDemo = ({
    control,
    onPick,
}: Pick<AllFieldsDemoProps, 'control' | 'onPick'>) => {
    const [isRevealed, setIsRevealed] = useState(false)

    return (
        <>
            <Form.Fieldset label="Text" info="Details other members can see on the profile.">
                <Form.Fieldset>
                    <Form.Label for="name" required info="Shown on the profile and in mentions.">
                        Name
                    </Form.Label>
                    <Form.Input
                        name="name"
                        control={control}
                        type="text"
                        placeholder="Enter name..."
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.Label
                        for="email"
                        required
                        info="Used to sign in, and never shown to other members."
                    >
                        Email
                    </Form.Label>
                    <Form.Input
                        name="email"
                        control={control}
                        type="email"
                        autoComplete="one-time-code"
                        placeholder="Enter email..."
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.Label
                        for="password"
                        required
                        info="At least 8 characters, mixing letters and digits."
                    >
                        Password
                    </Form.Label>
                    <Form.Input
                        name="password"
                        control={control}
                        type="password"
                        autoComplete="one-time-code"
                        placeholder="Enter password..."
                        addRevealPasswordIcon
                        revealPassword={isRevealed}
                        setRevealPassword={setIsRevealed}
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.Label for="bio" info="A short introduction, up to 200 characters.">
                        Bio
                    </Form.Label>
                    <Form.TextArea
                        name="bio"
                        control={control}
                        placeholder="Tell us about yourself..."
                        maxLength={200}
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.FieldArray
                        name="features"
                        control={control}
                        label="Features"
                        required
                        info="Each name is 5 to 20 characters and must be unique."
                        placeholder="feature-name"
                    />
                </Form.Fieldset>
            </Form.Fieldset>
            <Form.Separator />
            <Form.Fieldset label="Numbers" info="Counts that cap what the account may hold.">
                <Form.Fieldset>
                    <Form.NumberInput
                        name="count"
                        control={control}
                        label="Max users"
                        required
                        info="Between 1 and 10000; the ceiling on accounts."
                        min={1}
                        max={10000}
                        placeholder="0"
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Controller
                        name="seats"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Form.NumberOptions
                                value={field.value}
                                onChange={field.onChange}
                                options={FormsConstants.numberOptions}
                                label="Seats"
                                required
                                info="Pick from the list or type a count."
                                min={1}
                                max={10000}
                                placeholder="0"
                                error={fieldState.error?.message}
                            />
                        )}
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.NumberIncrement
                        name="guests"
                        control={control}
                        label="Guests"
                        required
                        info="Between 1 and 100, stepped with the minus and plus buttons."
                        min={1}
                        max={100}
                        placeholder="0"
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.Duration
                        name="duration"
                        control={control}
                        units={FormsConstants.durationUnits.token}
                        label="Duration"
                        required
                        info="Added up across day, hour and minute, then stored as milliseconds."
                    />
                </Form.Fieldset>
            </Form.Fieldset>
            <Form.Separator />
            <Form.Fieldset
                label="Dates"
                info="Dates are shown in the local time zone of the reader."
            >
                <Form.Fieldset>
                    <Form.Label
                        for="dob"
                        required
                        info="Typed as dd/mm/yyyy or picked from the calendar."
                    >
                        Date of Birth
                    </Form.Label>
                    <Form.DateInput name="dob" control={control} />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.Label for="dobNative" info="The date picker the browser itself provides.">
                        Date (Native)
                    </Form.Label>
                    <Form.Input name="dobNative" control={control} type="date" />
                </Form.Fieldset>
            </Form.Fieldset>
            <Form.Separator />
            <Form.Fieldset
                label="Choices"
                info="What the account may pick and which lists it searches."
            >
                <Form.Fieldset>
                    <Form.RadioGroup
                        label="Role"
                        htmlFor="role"
                        info="Admins change settings; users cannot."
                    >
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
                <Form.Fieldset>
                    <Form.Checkbox
                        name="terms"
                        control={control}
                        label="I agree to the terms"
                        info="Required before the account can be created."
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.Label
                        for="framework"
                        required
                        info="Type to search the list; picking one fills the field."
                    >
                        Framework
                    </Form.Label>
                    <Form.SearchInput
                        name="framework"
                        control={control}
                        options={FormsOptions.frameworkOptions}
                        placeholder="Select framework"
                        buttonIcon="arrow"
                        onSelect={(option) => onPick('framework', option.label)}
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.Label for="language" info="The language the interface is drawn in.">
                        Language
                    </Form.Label>
                    <Form.SearchInput
                        name="language"
                        control={control}
                        options={FormsOptions.languageOptions}
                        placeholder="Search language"
                        highlightMatch
                        onSelect={(option) => onPick('language', option.label)}
                    />
                </Form.Fieldset>
            </Form.Fieldset>
        </>
    )
}
