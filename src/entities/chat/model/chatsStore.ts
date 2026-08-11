import { defineStore } from "pinia";
import { ref } from "vue";
import type { Chat } from "@/entities/chat/model/types.ts";
import { chatsRequest } from "@/entities/chat/api/chatsApi";

export const useChatStore = defineStore("chatStore", () => {
  const chatsList = ref<Chat[]>([]);
  const hasMoreChats = ref(true);
  const isLoading = ref(false);
  const page = ref(0);

  const getChatsList = async () => {
    if (isLoading.value) return;

    isLoading.value = true;
    page.value = 1;

    try {
      const { items, hasMore } = await chatsRequest(page.value);
      chatsList.value = items;
      hasMoreChats.value = hasMore;
    } catch (e) {
      console.error(e);
    } finally {
      isLoading.value = false;
    }
  };

  const getNextChatsList = async () => {
    if (isLoading.value || !hasMoreChats.value) return;

    isLoading.value = true;
    const nextPage = page.value + 1;

    try {
      const { items, hasMore } = await chatsRequest(nextPage);
      chatsList.value.push(...items);
      hasMoreChats.value = hasMore;
      page.value = nextPage;
    } catch (e) {
      console.error(e);
    } finally {
      isLoading.value = false;
    }
  };

  const updateLastMessage = (
    chatId: string,
    text: string,
    createdAt: string,
  ) => {
    const chat = chatsList.value.find((c) => c.id === chatId);
    if (!chat) return;

    chat.lastMessage = text;
    chat.lastMessageAt = createdAt;
  };

  return {
    chatsList,
    hasMoreChats,
    isLoading,
    page,
    getChatsList,
    getNextChatsList,
    updateLastMessage,
  };
});
