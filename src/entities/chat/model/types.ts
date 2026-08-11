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
