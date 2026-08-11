<template>
  <div
    ref="scrollContainer"
    class="w-full h-full overflow-auto flex-1 flex flex-col gap-2"
  >
    <div ref="scrollTarget" class="h-1" />
    <div
      v-if="isLoading"
      class="flex justify-center p-2 text-primary bg-white rounded-full"
    >
      <BaseLoader class="w-6 h-6" />
    </div>
    <MessageItem v-for="item in messagesList" :key="item.id" :item="item" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from "vue";
import { useMessagesStore } from "@/entities/message/model/messagesStore.ts";
import { storeToRefs } from "pinia";
import MessageItem from "@/widgets/chat-window/MessageItem.vue";
import BaseLoader from "@/shared/ui/BaseLoader.vue";
import { useMessageInfiniteScroll } from "@/shared/composables/useMessageInfiniteScroll.ts";
import { useInfiniteScroll } from "@/shared/composables/useInfiniteScroll.ts";
import { useRoute } from "vue-router";
import { toRouteParam } from "@/shared/lib/routeParam.ts";

const route = useRoute();
const messagesStore = useMessagesStore();
const { messagesList, hasMoreMessages, isLoading } = storeToRefs(messagesStore);

const scrollContainer = ref<HTMLElement | null>(null);
const scrollTarget = ref<HTMLElement | null>(null);

const { beforePrepend, afterPrepend } =
  useMessageInfiniteScroll(scrollContainer);

useInfiniteScroll(scrollTarget, {
  hasMore: hasMoreMessages,
  isLoading,
  onLoadMore: async () => {
    const chatId = toRouteParam(route.params.chatId);
    beforePrepend();
    if (chatId) {
      await messagesStore.getPrevMessagesList(chatId);
    }
    await afterPrepend();
  },
  root: scrollContainer,
});

watch(
  () => messagesList.value.length,
  async () => {
    await nextTick();
    if (!scrollContainer.value) return;
    scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight;
  },
  { immediate: true },
);
</script>

<style scoped></style>
