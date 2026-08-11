import type { User, Chat, Message } from './types'
import { CURRENT_USER_ID } from './constants'

export const currentUser: User = {
    id: '0',
    name: 'Гомер',
    messages: [
      'ага',
      'ок',
      ')))))',
      'ахахахахха',
      'ты уже говорил',
      'а он чо',
      'спс',
      'лол',
    ],
    avatar: `/avatars/homer.webp`,
    online: isOnline(),
}

const users: User[] = [
  {
    id: '1',
    name: 'Агамемнон',
    messages: [
      "Выиграть войну оказалось проще, чем спокойно вернуться домой",
      "Перед походом убедитесь, что дома тоже всё под контролем",
      "Иногда победа обходится слишком дорого",
      "Не все битвы заканчиваются на поле боя",
      "Домашние проблемы всегда сложнее военных",
    ],
    avatar: `/avatars/agamemnon.webp`,
    online: isOnline(),
  },
  {
    id: '2',
    name: 'Одиссей',
    messages: [
      "ХЗ когда приеду( GPS опять повёл через какого-то циклопа",
      "Если меня опять занесёт на волшебный остров, забейте",
      "Домой добраться оказалось сложнее, чем выиграть войну",
      "Гайз, я жив. Просто маршрут оказался чуть длиннее, чем планировал",
      "Кажется, «короткий путь» снова оказался самым длинным",
    ],
    avatar: `/avatars/odyssey.webp`,
    online: isOnline(),
  },
  {
    id: '3',
    name: 'Пенелопа',
    messages: [
      "Все уже по третьему разу замуж вышли, а я всё ещё жду",
      "Статус отношений: «всё сложно». Уже двадцать лет",
      "Женихи опять пришли. Кто-нибудь знает, как отключить гостей?",
      "Если любишь человека, иногда приходится просто ждать",
      "Я уже закончила ткать. Начала заново",
    ],
    avatar: `/avatars/penelope.webp`,
    online: isOnline(),
  },
  {
    id: '4',
    name: 'Телемах',
    messages: [
      "Когда говорят «будь как отец», а ты даже не знаешь, где он",
      "Мама говорит ждать. Психолог говорит забыть. Кого слушать?",
      "Поиск продолжается. Пока найден только очередной слух",
      "Надеюсь, однажды он просто откроет дверь как ни в чём не бывало",
      "Походу семейные тайны передаются по наследству",
    ],
    avatar: `/avatars/telemachus.webp`,
    online: isOnline(),
  },
  {
    id: '5',
    name: 'Афина',
    messages: [
      "Я тебе уже три знака отправила. Алё",
      "ахахахаха",
      "Если план выглядит безумным, значит, скорее всего, он сработает",
      "Доверься процессу. Даже если пока ничего не понятно",
      "Я бы подсказала напрямую, но так неинтересно",
    ],
    avatar: `/avatars/athena.webp`,
    online: isOnline(),
  },
  {
    id: '6',
    name: 'Калипсо',
    messages: [
      "Предложила вечную жизнь. Он засобирался домой. Странный",
      "У меня остров, море и бессмертие. Но нет, ему нужна Итака",
      "Девочки, никогда не влюбляйтесь в путешественников",
      "Некоторые люди всегда выбирают дорогу, а не покой",
      "Сложно удержать того, кто уже мысленно дома",
    ],
    avatar: `/avatars/calypso.webp`,
    online: isOnline(),
  },
  {
    id: '7',
    name: 'Цирцея',
    messages: [
      "Не выводите меня. Заклинание ещё активно",
      "Если ведёшь себя как свинья, последствия будут соответствующие",
      "Сегодня без магии. Если никто не начнёт",
      "Мои красные флаги буквально магические",
      "Иногда людям полезно побыть кем-то другим",
    ],
    avatar: `/avatars/circe.webp`,
    online: isOnline(),
  },
  {
    id: '8',
    name: 'Евмей',
    messages: [
      "Не вижу в этом ничего плохого",
      "Хороший хозяин однажды вернётся. Я подожду",
      "Пока остальные делят имущество, я просто работаю",
      "Дом держится не на стенах, а на людях",
      "Не всё измеряется выгодой",
    ],
    avatar: `/avatars/eumaeus.webp`,
    online: isOnline(),
  },
  {
    id: '9',
    name: 'Антиной',
    messages: [
      "Мы тут уже обжились. Не надо всё портить своим возвращением",
      "Если человек двадцать лет не отвечает, это уже намёк?",
      "куку",
      "Капец! Он реально вернулся",
      "Кажется, ситуация резко вышла из-под контроля",
    ],
    avatar: `/avatars/antinous.webp`,
    online: isOnline(),
  },
  {
    id: '10',
    name: 'Елена',
    messages: [
      "Один необдуманный роман. Последствий на десять лет вперёд",
      "Иногда хочется просто удалить всю историю переписки",
      "Неловко вышло...",
      "Не думала, что всё зайдёт настолько далеко",
      "Кажется, извинений здесь уже недостаточно"
    ],
    avatar: `/avatars/helen.webp`,
    online: isOnline(),
  },
]

const CHATS_COUNT = 80
const MIN_MESSAGES_LENGTH = 20
const MAX_MESSAGES_LENGTH = 99
const MIN_LAST_ACTIVITY = 1000 * 60 * 3
const MAX_LAST_ACTIVITY = 1000 * 60 * 60 * 24 * 5

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function isOnline() {
  return Math.random() < 0.4
}

export function sortChatsByRecency(chats: Chat[]): Chat[] {
  return chats.sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime())
}

function setChats(): { chats: Chat[]; messages: Record<number, Message[]> } {
  const messages: Record<number, Message[]> = {}
  const chats: Chat[] = []
  let globalId = 1

  for (let i = 0; i < CHATS_COUNT; i++) {
    const chatId = i + 1
    const user = users[i % users.length]

    const count = MIN_MESSAGES_LENGTH + Math.floor(Math.random() * (MAX_MESSAGES_LENGTH - MIN_MESSAGES_LENGTH))
    const history: Message[] = []

    const lastActivity = MIN_LAST_ACTIVITY + Math.random() * (MAX_LAST_ACTIVITY - MIN_LAST_ACTIVITY)
    const lastMessageTime = Date.now() - lastActivity

    for (let j = 0; j < count; j++) {
      const messagesAfterThis = count - 1 - j
      const isFromContact = j % 2 === 0

      history.push({
        id: globalId++,
        chatId: String(chatId),
        authorId: isFromContact ? user.id : CURRENT_USER_ID,
        text: isFromContact ? pick(user.messages) : pick(currentUser.messages),
        createdAt: new Date(lastMessageTime - messagesAfterThis * 1000 * 60 * 5).toISOString(),
      })
    }

    messages[chatId] = history

    const last = history[history.length - 1]

    chats.push({
      id: String(chatId),
      userId: user.id,
      user,
      lastMessage: last.text,
      lastMessageAt: last.createdAt,
      lastMessageAuthorId: last.authorId,
    })
  }

  sortChatsByRecency(chats)

  return { chats, messages }
}

const { chats, messages } = setChats()

export const db = {
  users,
  currentUser,
  chats,
  messages,
}
