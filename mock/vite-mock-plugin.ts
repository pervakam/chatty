import type { Plugin, Connect } from 'vite'
import { delay } from './delay'
import { handleAuth } from './handlers/auth.handler'
import { handleUser } from './handlers/user.handler'
import { handleChats } from './handlers/chats.handler'
import { handleMessages } from './handlers/messages.handler'
import type { HandlerResult } from './types'
import { TOKEN_PREFIX } from './constants'

function readBody(req: Connect.IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => (data += chunk))
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {})
      } catch (e) {
        reject(e)
      }
    })
    req.on('error', reject)
  })
}

function isAuthorized(req: Connect.IncomingMessage): boolean {
  const header = req.headers.authorization
  if (!header) return false

  const [scheme, token] = header.split(' ')
  return scheme === 'Bearer' && !!token && token.startsWith(TOKEN_PREFIX)
}

function jsonMiddleware(
  handler: (req: Connect.IncomingMessage, body: unknown) => Promise<HandlerResult>,
  options: { requireAuth?: boolean } = {}
): Connect.NextHandleFunction {
  return (req, res, next) => {
    void (async () => {
      try {
        if (options.requireAuth && !isAuthorized(req)) {
          await delay()
          res.statusCode = 401
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ message: 'Не авторизован' }))
          return
        }

        const body = req.method !== 'GET' ? await readBody(req) : undefined
        const { status, data } = await handler(req, body)

        await delay()

        res.statusCode = status
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(data))
      } catch (err) {
        next(err)
      }
    })()
  }
}

export function mockApiPlugin(): Plugin {
  return {
    name: 'mock-api',
    configureServer(server) {
      server.middlewares.use('/api/auth', jsonMiddleware(handleAuth))
      server.middlewares.use('/api/user', jsonMiddleware(handleUser, { requireAuth: true }))
      server.middlewares.use('/api/chats', jsonMiddleware(handleChats, { requireAuth: true }))
      server.middlewares.use('/api/messages', jsonMiddleware(handleMessages, { requireAuth: true }))
    },
  }
}
