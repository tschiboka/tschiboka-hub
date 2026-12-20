import { Accessor } from '../Accessor'
import { CodeConstants } from '../../Code'

// The code block a story draws, and the parts it shows.
export class CodeAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            header: () => this.element.querySelector('.Code__header'),
            fileName: () => this.element.querySelector('.Code__file-name'),
            language: () => this.element.querySelector('.Code__language'),
            highlighter: () => this.require('pre'),
            highlighterCode: () => this.require('pre > code'),
            copyControl: () => this.scope.getByRole('button', { name: CodeConstants.labels.copy }),
        }
    }

    get Do() {
        return {
            ...super.Do,
            copy: async () => await Accessor.user.click(this.Get.copyControl()),
        }
    }
}
