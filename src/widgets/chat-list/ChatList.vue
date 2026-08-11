<template>
  <div
    ref="scrollContainer"
    class="h-full bg-white lg:rounded-3xl px-2 py-4 overflow-auto"
  >
    <div v-for="chat in sortedChats" :key="chat.id" class="">
      <ChatListItem
        :chat="chat"
        :activeChatId="activeChatId"
        @setChat="setChat"
      />
    </div>
    <div ref="scrollTarget" class="h-1" />
    <div v-if="isLoading" class="flex justify-center p-2 text-primary">
      <BaseLoader class="w-6 h-6" />
    </div>
  </div>
</template>

<script setup lang="ts">
import ChatListItem from "@/widgets/chat-list/ChatListItem.vue";
import BaseLoader from "@/shared/ui/BaseLoader.vue";
import { useChatStore } from "@/entities/chat/model/chatsStore.ts";
import { storeToRefs } from "pinia";
import { onMounted, ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useInfiniteScroll } from "@/shared/composables/useInfiniteScroll.ts";
import type { Chat } from "@/entities/chat/model/types.ts";

defineProps<{
  activeChatId: string | null;
}>();

const emit = defineEmits<{
  (e: "setActiveChatId", id: string): void;
}>();

const router = useRouter();
const route = useRoute();
const chatStore = useChatStore();

const { chatsList, hasMoreChats, isLoading } = storeToRefs(chatStore);
const scrollContainer = ref<HTMLElement | null>(null);
const scrollTarget = ref<HTMLElement | null>(null);

const setChat = (chat: Chat) => {
  emit("setActiveChatId", chat.id);
  router.push(`/chats/${chat.id}`);
};

const sortedChats = computed(() => {
  return [...chatsList.value].sort(
    (a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime(),
  );
});

useInfiniteScroll(scrollTarget, {
  hasMore: hasMoreChats,
  isLoading,
  onLoadMore: () => chatStore.getNextChatsList(),
  root: scrollContainer,
});

onMounted(() => {
  if (route.params.chatId) {
    emit("setActiveChatId", String(route.params.chatId));
  }
});
</script>

<style scoped></style>
