import { httpClient } from "@/shared/api/httpClient";
import type { Message } from "@/entities/message/model/types.ts";

export async function sendMessageRequest(
  chatId: string,
  text: string,
): Promise<Message> {
  return httpClient.post("/messages", { chatId, text });
}
