import { DateTime, Transformer } from '@common-utils'
import type { TokenResource } from '@api/app'
import type { IToken } from '../Token'

/**
 * Maps a stored verification token to the API resource, whose dates are ISO strings.
 *
 * @param doc - the stored token document.
 */
const toToken = (doc: IToken): TokenResource => ({
    token: doc.token,
    created: DateTime.Format.toIso(doc.created),
})

export const UsersTransformers = Transformer.Create({
    Resource: { toToken },
})
