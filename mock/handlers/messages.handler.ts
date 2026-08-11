import type { Connect } from 'vite'
import { db, sortChatsByRecency } from '../db'
import type { HandlerResult, Message } from '../types'
import { CURRENT_USER_ID } from '../constants'

const PAGE_SIZE = 50
const SEND_FAILURE_RATE = 0.1

export async function handleMessages(
  req: Connect.IncomingMessage,
  body: unknown
): Promise<HandlerResult> {
  const url = new URL(req.url ?? '', 'http://localhost')

  if (req.method === 'GET') {
    const chatId = Number(url.searchParams.get('chatId'))
    const page = Number(url.searchParams.get('page') ?? '1')

    if (!chatId || !db.messages[chatId]) {
      return { status: 404, data: { message: 'Чат не найден' } }
    }

    const history = db.messages[chatId]
    const end = history.length - (page - 1) * PAGE_SIZE
    const start = Math.max(0, end - PAGE_SIZE)
    const items = history.slice(start, end)

    return {
      status: 200,
      data: {
        items,
        page,
        hasMore: start > 0,
      },
    }
  }

  if (req.method === 'POST') {
    const { chatId: rawChatId, text } = (body ?? {}) as { chatId?: number | string; text?: string }
    const chatId = Number(rawChatId)

    if (!chatId || !db.messages[chatId]) {
      return { status: 404, data: { message: 'Чат не найден' } }
    }
    if (!text || !text.trim()) {
      return { status: 400, data: { message: 'Пустое сообщение' } }
    }

    if (Math.random() < SEND_FAILURE_RATE) {
      return { status: 500, data: { message: 'Не удалось отправить сообщение' } }
    }

    const message: Message = {
      id: Date.now(),
      chatId: String(chatId),
      authorId: String(CURRENT_USER_ID),
      text,
      createdAt: new Date().toISOString(),
    }

    db.messages[chatId].push(message)

    const chat = db.chats.find((c) => c.id === String(chatId))
    if (chat) {
      chat.lastMessage = text
      chat.lastMessageAt = message.createdAt
      chat.lastMessageAuthorId = message.authorId

      sortChatsByRecency(db.chats)
    }

    return { status: 201, data: message }
  }

  return { status: 405, data: { message: 'Method not allowed' } }
}
