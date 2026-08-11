export interface Message {
  id?: number;
  chatId: string;
  authorId: string;
  text: string;
  errorText?: string;
  createdAt?: string;
}
