import type { AnyFunction, Dictionary } from '../Generics'

/** The request leaves a feature may declare — one per HTTP verb, named for its payload. */
export type TransformerRequestLeaf = 'toGet' | 'toPost' | 'toPut' | 'toPatch' | 'toDelete'

/** The four categories a feature's transforms live under; a key names the output. */
export type TransformerShape = {
    Resource?: Dictionary<AnyFunction>
    Form?: Dictionary<AnyFunction>
    View?: Dictionary<AnyFunction>
    Request?: Partial<Record<TransformerRequestLeaf, AnyFunction>>
}
