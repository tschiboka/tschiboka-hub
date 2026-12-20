import { isDefined } from '@common-utils'
import { Accessor } from '../Accessor'
import { ToastConstants } from '../../Toast'

// A toast as it is drawn: what it says, the pills it carries, and the two controls it offers.
export class ToastAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            title: () => this.require('.Toast__title').textContent,
            message: () => this.require('.Toast__message').textContent,
            pills: () =>
                Array.from(this.element.querySelectorAll('.Pill')).map((pill) => pill.textContent),
            pillClasses: () =>
                Array.from(this.element.querySelectorAll('.Pill')).map((pill) => pill.className),
            countdown: () => this.element.querySelector('.Toast__countdown')?.textContent ?? null,
            detail: () => this.element.querySelector('.Toast__detail')?.textContent ?? null,
            detailClass: () => this.element.querySelector('.Toast__detail')?.className ?? null,
            expanded: () => isDefined(this.element.querySelector('.Toast__detail')),
            closeControl: () =>
                this.scope.getByRole('button', { name: ToastConstants.labels.dismiss }),
            copyControl: () => this.scope.getByRole('button', { name: ToastConstants.labels.copy }),
            toggleLabel: () =>
                Array.from(this.element.querySelectorAll('.Toast__actions button'))
                    .map((button) => button.textContent)
                    .find(
                        (label) =>
                            label === ToastConstants.labels.expand ||
                            label === ToastConstants.labels.collapse,
                    ) ?? null,
        }
    }

    get Do() {
        return {
            ...super.Do,
            dismiss: async () =>
                await Accessor.user.click(
                    this.scope.getByRole('button', { name: ToastConstants.labels.dismiss }),
                ),
            copy: async () =>
                await Accessor.user.click(
                    this.scope.getByRole('button', { name: ToastConstants.labels.copy }),
                ),
            expand: async () =>
                await Accessor.user.click(
                    this.scope.getByRole('button', { name: ToastConstants.labels.expand }),
                ),
            collapse: async () =>
                await Accessor.user.click(
                    this.scope.getByRole('button', { name: ToastConstants.labels.collapse }),
                ),
        }
    }
}
