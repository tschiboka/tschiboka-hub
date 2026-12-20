import { describe, it, expect, vi, afterEach } from 'vitest'
import { act } from '@testing-library/react'
import { Browser } from '@common-utils'
import { Accessor } from '@common-ux/Test'
import { ToastMocks } from './Toast.mocks'
import { ToastTestUtils } from './Toast.spec.utils'
import { ToastConstants } from '../Toast.constants'
import { Toast } from '../index'

const { renderToast, renderStack } = ToastTestUtils

describe('Toast', () => {
    afterEach(() => {
        vi.useRealTimers()
        vi.restoreAllMocks()
    })

    describe('content', () => {
        it('should render the title', () =>
            expect(renderToast(ToastMocks.persistent).Get.title()).toBe(
                ToastMocks.persistent.title,
            ))

        it('should render the message', () =>
            expect(renderToast(ToastMocks.persistent).Get.message()).toBe(
                ToastMocks.persistent.message,
            ))

        it('should announce itself as an alert', () =>
            expect(renderToast(ToastMocks.persistent).node).toHaveAttribute('role', 'alert'))

        it('should render the status as one pill', () =>
            expect(renderToast(ToastMocks.timed).Get.pills()).toEqual([ToastMocks.statusPill]))

        it('should render no pill where the toast carries none', () =>
            expect(renderToast(ToastMocks.plain).Get.pills()).toEqual([]))

        it('should render a kind without a status on its own', () =>
            expect(renderToast(ToastMocks.kindOnly).Get.pills()).toEqual([ToastMocks.kindLabel]))

        it('should join the status code and its text with a dash', () =>
            expect(
                renderToast({ ...ToastMocks.timed, status: ToastMocks.notFoundStatus }).Get.pills(),
            ).toEqual([ToastMocks.notFoundPill]))

        it('should colour a 5xx status as an error', () =>
            expect(renderToast(ToastMocks.timed).Get.pillClasses()[0]).toContain('Pill--error'))

        it('should colour a 404 status as a warning', () =>
            expect(
                renderToast({
                    ...ToastMocks.timed,
                    status: ToastMocks.notFoundStatus,
                }).Get.pillClasses()[0],
            ).toContain('Pill--warning'))

        it('should colour a 403 status as an error', () =>
            expect(
                renderToast({
                    ...ToastMocks.timed,
                    status: ToastMocks.forbiddenStatus,
                }).Get.pillClasses()[0],
            ).toContain('Pill--error'))

        it('should give the toast the status colour', () =>
            expect(
                renderToast({ ...ToastMocks.timed, status: ToastMocks.badRequestStatus }).node,
            ).toHaveClass('Toast--warning'))

        it('should keep the pill while the detail is collapsed', () =>
            expect(renderToast({ ...ToastMocks.timed, isExpanded: false }).Get.pills()).toEqual([
                ToastMocks.statusPill,
            ]))
    })

    describe('dismissal', () => {
        it('should render no close control without a handler', () =>
            expect(renderToast(ToastMocks.persistent).Has.closeControl()).toBe(false))

        it('should show the Esc key on the close control', () =>
            expect(
                renderToast({ ...ToastMocks.persistent, onDismiss: vi.fn() }).Get.byText(
                    ToastConstants.labels.esc,
                ),
            ).toBeInTheDocument())

        it('should call the handler when the close control is pressed', async () => {
            const onDismiss = vi.fn()

            await renderToast({ ...ToastMocks.persistent, onDismiss }).Do.dismiss()

            expect(onDismiss).toHaveBeenCalledOnce()
        })
    })

    describe('expansion', () => {
        it('should keep the detail hidden while collapsed', () =>
            expect(renderToast({ ...ToastMocks.timed, isExpanded: false }).Get.detail()).toBeNull())

        it('should show the detail once expanded', () =>
            expect(renderToast({ ...ToastMocks.timed, isExpanded: true }).Get.detail()).toBe(
                ToastMocks.detailText,
            ))

        it('should show a detail with no action', () =>
            expect(renderToast(ToastMocks.detailOnly).Get.detail()).toBe(ToastMocks.detailText))

        it('should draw a json detail highlighted', () =>
            expect(
                renderToast({ ...ToastMocks.timed, detail: '{"a": 1}' }).Get.detailClass(),
            ).toContain('Pre--highlighted'))

        it('should draw a text detail plain', () =>
            expect(renderToast(ToastMocks.timed).Get.detailClass()).toContain('Pre--plain'))
    })

    describe('countdown', () => {
        it('should show the seconds left on a timed toast', () =>
            expect(renderToast(ToastMocks.timed).Get.countdown()).toBe(ToastMocks.countdownLabel))

        it('should show no countdown on a persistent toast', () =>
            expect(renderToast(ToastMocks.persistent).Get.countdown()).toBeNull())

        it('should read Paused while the reader is on the toast', async () => {
            const toast = renderToast(ToastMocks.timed)

            await toast.Do.hover()

            expect(toast.Get.countdown()).toBe(ToastConstants.labels.paused)
        })

        it('should count down while the toast is live', async () => {
            vi.useFakeTimers()
            const toast = renderToast({ ...ToastMocks.timed, dismissAfterMs: ToastMocks.shortMs })

            await act(() => vi.advanceTimersByTime(ToastMocks.oneSecondMs))

            expect(toast.Get.countdown()).toBe(ToastMocks.tickedLabel)
        })

        it('should keep counting while the toast is expanded', async () => {
            vi.useFakeTimers()
            const toast = renderToast({
                ...ToastMocks.timed,
                dismissAfterMs: ToastMocks.shortMs,
                isExpanded: true,
            })

            await act(() => vi.advanceTimersByTime(ToastMocks.oneSecondMs))

            expect(toast.Get.countdown()).toBe(ToastMocks.tickedLabel)
        })
    })

    describe('pausing', () => {
        it('should hold the countdown while the reader is on the toast', async () => {
            const onPause = vi.fn()

            await renderToast({ ...ToastMocks.timed, onPause }).Do.hover()

            expect(onPause).toHaveBeenCalled()
        })

        it('should release the countdown once the reader leaves', async () => {
            const onResume = vi.fn()
            const toast = renderToast({ ...ToastMocks.timed, onResume })

            await toast.Do.hover()
            await toast.Do.unhover()

            expect(onResume).toHaveBeenCalled()
        })
    })

    describe('copying', () => {
        it('should render no copy control without a detail', () =>
            expect(renderToast(ToastMocks.persistent).Has.copyControl()).toBe(false))

        it('should copy the detail text when the copy control is pressed', async () => {
            vi.spyOn(Browser, 'copyToClipboard').mockResolvedValue(undefined)

            await renderToast(ToastMocks.timed).Do.copy()

            expect(Browser.copyToClipboard).toHaveBeenCalledWith(ToastMocks.detailText)
        })

        it('should label the copy control Copied after a press', async () => {
            vi.spyOn(Browser, 'copyToClipboard').mockResolvedValue(undefined)

            const toast = renderToast(ToastMocks.timed)
            await toast.Do.copy()

            expect(
                Accessor.screen.getByRole('button', { name: ToastConstants.labels.copied }),
            ).toBeInTheDocument()
        })
    })

    describe('ToastStack', () => {
        it('should draw the toasts it is given', () => {
            const stack = renderStack(<Toast.Item {...ToastMocks.plain} />)

            expect(stack.container.firstElementChild).toHaveClass('ToastStack')
            expect(stack.getByText(ToastMocks.plain.title)).toBeInTheDocument()
        })

        it('should count the toasts in the clear-all control', () => {
            const stack = renderStack(
                [
                    <Toast.Item key="plain" {...ToastMocks.plain} />,
                    <Toast.Item key="kindOnly" {...ToastMocks.kindOnly} />,
                ],
                vi.fn(),
            )

            expect(stack.getByLabelText(ToastConstants.labels.clearAll)).toHaveTextContent('2')
        })

        it('should call the clear-all handler when pressed', async () => {
            const onDismissAll = vi.fn()
            const stack = renderStack(<Toast.Item {...ToastMocks.plain} />, onDismissAll)

            await Accessor.user.click(stack.getByLabelText(ToastConstants.labels.clearAll))

            expect(onDismissAll).toHaveBeenCalledOnce()
        })
    })
})
