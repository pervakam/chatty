import { defineStore } from "pinia";
import { ref } from "vue";
import type { Message } from "@/entities/message/model/types.ts";
import { sendMessageRequest } from "@/features/send-message/api/sendMessageApi";
import { useMessagesStore } from "@/entities/message/model/messagesStore.ts";

export const useSendMessagesStore = defineStore("sendMessagesStore", () => {
  const lastMessage = ref<Message>();

  const messagesStore = useMessagesStore();

  const sendMessages = async (chatId: string, text: string) => {
    try {
      const message = await sendMessageRequest(chatId, text);
      lastMessage.value = message;
      messagesStore.addMessage(message);
      return message;
    } catch (e) {
      const errorMessage: Message = {
        chatId: chatId,
        authorId: "0",
        text: text,
        errorText: e instanceof Error ? e.message : 'Не удалось отправить сообщение',
      };

      messagesStore.addMessage(errorMessage)
    }
  };

  return {
    sendMessages,
    lastMessage,
  };
});
