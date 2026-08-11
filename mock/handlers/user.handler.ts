import type { Connect } from 'vite'
import type { HandlerResult } from '../types'
import { db } from '../db'

export async function handleUser(req: Connect.IncomingMessage): Promise<HandlerResult> {
  const user = db.currentUser

  if (!user) {
    return { status: 404, data: { message: 'User not found' } }
  }

  return { status: 200, data: { user } }
}
