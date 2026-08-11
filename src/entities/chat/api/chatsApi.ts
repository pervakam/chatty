import { httpClient } from "@/shared/api/httpClient";
import type { PaginatedResponse } from "@/shared/types/api";
import type { Chat } from "@/entities/chat/model/types.ts";

export async function chatsRequest(
  page: number,
): Promise<PaginatedResponse<Chat>> {
  return httpClient.get(`/chats?page=${page}`);
}
