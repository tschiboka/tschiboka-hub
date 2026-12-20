import { Accessor } from '../Accessor'

// A pre block as it is drawn: the code it shows, and whether the highlighter coloured it.
export class PreAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            highlighterCode: () => this.require('pre > code'),
        }
    }
}
