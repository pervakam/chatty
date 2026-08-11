import type { Connect } from 'vite'
import { db } from '../db'
import type { HandlerResult } from '../types'

const PAGE_SIZE = 25

export async function handleChats(
  req: Connect.IncomingMessage,
  _body: unknown
): Promise<HandlerResult> {
  const url = new URL(req.url ?? '', 'http://localhost')
  const page = Number(url.searchParams.get('page') ?? '1')

  const start = (page - 1) * PAGE_SIZE
  const end = page * PAGE_SIZE
  const items = db.chats.slice(start, end).map((chat) => {
    const user = db.users.find((u) => u.id === chat.userId)
    return { ...chat, user }
  })

  return {
    status: 200,
    data: {
      items,
      page,
      hasMore: end < db.chats.length,
    },
  }
}
