import { DateTime } from '../DateTime'
import { isArray, isDate, isObjectId, isPlainObject } from '../Predicate'
import type { SerializableDocument } from './Resource.types'
import type { Dictionary } from '../Generics'

/** Recursively convert `ObjectId`s → strings, dates → ISO strings and strip Mongoose version keys (`__v`/`__t`). */
const toResourceValue = (value: unknown): unknown => {
    if (isArray(value)) return value.map(toResourceValue)
    if (isDate(value)) return DateTime.Format.toIso(value)
    if (isObjectId(value)) return value.toString()
    if (isPlainObject(value))
        return Object.entries(value).reduce<Dictionary>((out, [key, item]) => {
            if (key === '__v' || key === '__t') return out
            out[key] = toResourceValue(item)
            return out
        }, {})

    return value
}

/** The transforms every stored document takes on its way to the wire: one resource per document. */
export const Resource = {
    /**
     * Convert a Mongoose document to its client-facing resource form: `ObjectId`s → strings,
     * dates → ISO strings and `__v`/`__t` stripped (type-safe version of what `res.json`
     * serialises).
     *
     * The result is typed as the caller-provided resource `T`; the deep recursive conversion
     * cannot be statically proven to equal `T`, so the runtime normalisation is asserted once at
     * this boundary.
     *
     * @param doc - the stored document.
     * @returns the document as the wire carries it.
     */
    toResource: <T>(doc: SerializableDocument): T => toResourceValue(doc.toObject()) as T,
}
