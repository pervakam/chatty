export interface User {
  id: string
  name: string
  messages: string[]
  avatar: string
  online: boolean
}

export interface Chat {
  id: string
  userId: string
  user: User
  lastMessage: string
  lastMessageAt: string
  lastMessageAuthorId: string
}

export interface Message {
  id: number
  chatId: string
  authorId: string
  text: string
  createdAt: string
}

export interface HandlerResult {
  status: number
  data: unknown
}
