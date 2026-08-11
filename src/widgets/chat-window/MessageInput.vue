<template>
  <div class="bg-white rounded-3xl py-2 pl-10 pr-2 w-full">
    <form class="w-full flex items-center" @submit.prevent="send">
      <BaseTextArea
        id="message"
        label="Сообщение"
        class="w-full h-full"
        v-model="message"
        @submit="send"
      />
      <BaseButton
        type="submit"
        :is-disabled="!message"
        class="text-white rounded-full p-1 w-10 h-10 flex items-center justify-center"
      >
        <IconSend />
      </BaseButton>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import BaseTextArea from "@/shared/ui/BaseTextArea.vue";
import BaseButton from "@/shared/ui/BaseButton.vue";
import IconSend from "@/shared/ui/icons/IconSend.vue";
import { useSendMessagesStore } from "@/features/send-message/model/sendMessageStore.ts";
import { useChatStore } from "@/entities/chat/model/chatsStore.ts";
import { useRoute } from "vue-router";
import { toRouteParam } from "@/shared/lib/routeParam.ts";

const sendMessagesStore = useSendMessagesStore();
const chatStore = useChatStore();
const route = useRoute();

const message = ref("");

const send = async () => {
  const chatId = toRouteParam(route.params.chatId);
  if (!chatId) return;
  if(!message.value.trim()) return

  const sent = await sendMessagesStore.sendMessages(chatId, message.value);
  message.value = "";

  if (sent) {
    chatStore.updateLastMessage(
      sent.chatId,
      sent.text,
      sent.createdAt ?? new Date().toISOString(),
    );
  }
};
</script>

<style scoped></style>
