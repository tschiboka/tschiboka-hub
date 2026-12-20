import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { SettingsService } from './Settings.service'
import { AuthMiddleware } from '../Auth'
import type {
    GetSettingsRequest,
    GetSettingsResponse,
    PostSettingsRequest,
    PostSettingsResponse,
} from '@api/app'

export const SettingsRouter = Router()
    .get<GetSettingsRequest, GetSettingsResponse>('/', async (_req, res) => {
        const settings = await SettingsService.get()
        Server.ApiResponder.ok(res, { settings })
    })
    .post<PostSettingsRequest, PostSettingsResponse>(
        '/',
        AuthMiddleware.requireAdmin,
        async (req, res) => {
            const { settings, created } = await SettingsService.upsert(req.body)
            if (created) return Server.ApiResponder.created(res, { settings })

            return Server.ApiResponder.ok(res, { settings })
        },
    )
