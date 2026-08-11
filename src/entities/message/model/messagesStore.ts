import { defineStore } from "pinia";
import { ref } from "vue";
import type { Message } from "@/entities/message/model/types.ts";
import { messagesRequest } from "@/entities/message/api/messagesApi";

export const useMessagesStore = defineStore("messagesStore", () => {
  const messagesList = ref<Message[]>([]);
  const hasMoreMessages = ref(true);
  const isLoading = ref(false);
  const page = ref(0);

  const getMessagesList = async (chatId: string) => {
    if (isLoading.value) return;

    isLoading.value = true;
    page.value = 1;

    try {
      const { items, hasMore } = await messagesRequest(chatId, String(page.value));
      messagesList.value = items;
      hasMoreMessages.value = hasMore;
    } catch (e) {
      console.error(e);
    } finally {
      isLoading.value = false;
    }
  };

  const getPrevMessagesList = async (chatId: string) => {
    if (isLoading.value || !hasMoreMessages.value) return;

    isLoading.value = true;
    const prevPage = page.value + 1;

    try {
      const { items, hasMore } = await messagesRequest(chatId, String(prevPage));
      messagesList.value.unshift(...items);
      hasMoreMessages.value = hasMore;
      page.value = prevPage;
    } catch (e) {
      console.error(e);
    } finally {
      isLoading.value = false;
    }
  };

  function addMessage(message: Message) {
    messagesList.value.push(message)
  }

  return {
    messagesList,
    hasMoreMessages,
    isLoading,
    page,
    getMessagesList,
    getPrevMessagesList,
    addMessage
  };
});
