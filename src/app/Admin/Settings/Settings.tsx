import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { ClientMessage } from '@common-utils'
import { Form, Grid } from '@common-ux'
import { Notifications, Session } from '@shared-context'
import { SettingsConstants } from './Settings.constants'
import { SettingsDefaults } from './Settings.defaults'
import { SettingsHandlers } from './Settings.handlers'
import { SettingsSchema } from './Settings.schema'
import { SettingsTransformers } from './Settings.transformers'
import { AdminQueries } from '../Admin.queries'
import type { SettingsFormData } from './Settings.types'

/**
 * The settings form: the live settings as fields, saved back through the upsert route.
 *
 * @example
 * <Settings />
 */
export const Settings = () => {
    const { notify } = Notifications.useContext()
    const { session, setSession } = Session.useContext()
    const { data, isSuccess, refetch } = AdminQueries.Settings.useGet()
    const { control, handleSubmit, reset } = useForm<SettingsFormData>({
        defaultValues: SettingsDefaults.defaults,
        resolver: SettingsSchema.resolver,
    })

    const { mutateAsync, isPending } = AdminQueries.Settings.usePost({
        onSuccess: (response) => {
            const { settings } = response.data
            reset(SettingsTransformers.Form.toFormData(settings))
            setSession({ ...session, settings })
            void refetch()
            notify({
                variant: 'success',
                title: ClientMessage.Success.Saved('settings'),
                message: 'The app now runs on the saved settings',
                status: `${response.status} ${response.statusText}`,
                detail: JSON.stringify(settings, null, 2),
            })
        },
    })

    useEffect(() => {
        if (isSuccess && data?.settings) reset(SettingsTransformers.Form.toFormData(data.settings))
    }, [isSuccess, data, reset])

    const handleSave = handleSubmit((formData) =>
        SettingsHandlers.submit(formData, (payload) => mutateAsync(payload)).catch(
            () => undefined, // the queue raises the failure
        ),
    )

    return (
        <Form
            autoComplete="off"
            ariaLabel="Settings form"
            onSubmit={handleSave}
            info={SettingsConstants.info.form}
        >
            <Form.Fieldset label="Users" info={SettingsConstants.info.users}>
                <Grid columns={{ base: 1, md: 3 }} gap="12" align="end">
                    <Form.Fieldset>
                        <Form.NumberIncrement
                            name="maxUsers"
                            control={control}
                            label="Max users"
                            required
                            min={SettingsConstants.fieldLimits.maxUsers.min}
                            max={SettingsConstants.fieldLimits.maxUsers.max}
                        />
                    </Form.Fieldset>
                    <Form.Fieldset className="grid-span-md-2">
                        <Form.Checkbox
                            name="enableUserRegistration"
                            control={control}
                            label="User registration"
                        />
                    </Form.Fieldset>
                </Grid>
                <Form.Fieldset>
                    <Form.Duration
                        name="registrationTokensExpireInMs"
                        control={control}
                        units={SettingsConstants.units.token}
                        label="Registration token expiry"
                        required
                    />
                </Form.Fieldset>
            </Form.Fieldset>
            <Form.Separator />
            <Form.Fieldset label="Sessions" info={SettingsConstants.info.sessions}>
                <Form.Fieldset>
                    <Form.Duration
                        name="sessionTokensExpireInMs"
                        control={control}
                        units={SettingsConstants.units.token}
                        label="Session token expiry"
                        required
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.Duration
                        name="sessionHeartbeatInMs"
                        control={control}
                        units={SettingsConstants.units.heartbeat}
                        label="Session heartbeat"
                        required
                    />
                </Form.Fieldset>
            </Form.Fieldset>
            <Form.Separator />
            <Form.Fieldset label="Application" info={SettingsConstants.info.application}>
                <Form.Fieldset>
                    <Form.Checkbox
                        name="enableMaintenanceMode"
                        control={control}
                        label="Maintenance mode"
                        info={SettingsConstants.info.maintenanceMode}
                    />
                </Form.Fieldset>
                <Form.Fieldset>
                    <Form.FieldArray
                        name="enabledFeatures"
                        control={control}
                        label="Enabled features"
                        info={SettingsConstants.info.enabledFeatures}
                        placeholder="new-feature"
                        maxLength={SettingsConstants.fieldLimits.enabledFeatures.max}
                    />
                </Form.Fieldset>
            </Form.Fieldset>
            <Form.ButtonGroup>
                <Form.Button type="submit" disabled={isPending}>
                    {isPending ? 'Saving…' : 'Save settings'}
                </Form.Button>
            </Form.ButtonGroup>
        </Form>
    )
}
