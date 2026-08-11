import type { Connect } from 'vite'
import type { HandlerResult } from '../types'
import { CURRENT_USER_ID, TOKEN_PREFIX } from '../constants'
import { currentUser } from "../db";

const VALID_LOGIN = 'user'
const VALID_PASSWORD = 'password'

export async function handleAuth(_req: Connect.IncomingMessage, body: unknown): Promise<HandlerResult> {
  const { login, password } = (body ?? {}) as { login?: string; password?: string }

  if (login === VALID_LOGIN && password === VALID_PASSWORD) {
    return {
      status: 200,
      data: {
        token: `${TOKEN_PREFIX}${Date.now()}`,
        user: { id: CURRENT_USER_ID, name: currentUser.name, avatar: currentUser.avatar },
      },
    }
  }

  return { status: 401, data: { message: 'Неверный логин или пароль' } }
}
