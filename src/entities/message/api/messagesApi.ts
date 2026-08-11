import { httpClient } from "@/shared/api/httpClient";
import type { Message } from "@/entities/message/model/types.ts";

interface MessagesResponse {
  items: Message[];
  page: number;
  hasMore: boolean;
}

export async function messagesRequest(
  chatId: string,
  page: string,
): Promise<MessagesResponse> {
  const params = new URLSearchParams({ chatId, page });

  return httpClient.get(`/messages?${params}`);
}
