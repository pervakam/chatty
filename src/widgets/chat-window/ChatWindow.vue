<template>
  <div
    v-if="messagesList.length"
    class="w-full h-full overflow-hidden flex flex-col gap-4"
  >
    <MessageList />
    <MessageInput />
  </div>
  <div
    v-else
    class="text-white bg-primary py-2 px-3 rounded-full flex items-center justify-center w-fit"
  >
    <span>Выберите чат</span>
  </div>
</template>

<script setup lang="ts">
import { watch } from "vue";
import { useMessagesStore } from "@/entities/message/model/messagesStore";
import { useRoute } from "vue-router";
import { storeToRefs } from "pinia";
import MessageList from "@/widgets/chat-window/MessageList.vue";
import MessageInput from "@/widgets/chat-window/MessageInput.vue";
import { toRouteParam } from "@/shared/lib/routeParam.ts";

const route = useRoute();

const messagesStore = useMessagesStore();

const { messagesList } = storeToRefs(messagesStore);

watch(
  () => toRouteParam(route.params.chatId),
  (newChatId) => {
    if (newChatId) {
      messagesStore.getMessagesList(newChatId);
    }
  },
  { immediate: true },
);
</script>

<style scoped></style>
