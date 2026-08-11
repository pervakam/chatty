<template>
  <div
    :class="[
      activeChatId === chat.id
        ? 'bg-primary text-white bg-active'
        : 'hover:bg-light',
      'p-2 rounded-3xl cursor-pointer transition-[0.3s_ease] flex gap-2',
    ]"
    @click="emit('setChat', chat)"
  >
    <ChatAvatar
      :avatar="chat.user.avatar"
      :name="chat.user.name"
      :online="chat.user.online"
    />
    <div class="min-w-0 flex-1 flex flex-col">
      <div class="flex justify-between">
        <p class="font-bold">{{ chat.user.name }}</p>
        <p
          :class="[
            activeChatId === chat.id ? 'text-white' : 'text-secondary',
            'text-xs',
          ]"
        >
          {{ formatChatDate(chat.lastMessageAt) }}
        </p>
      </div>
      <p
        :class="[
          activeChatId === chat.id ? 'text-white' : 'text-secondary',
          'truncate text-secondary text-sm mt-auto',
        ]"
      >
        {{ chat.lastMessage }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Chat } from "@/entities/chat/model/types.ts";
import { formatChatDate } from "@/shared/lib/formatDate.ts";
import ChatAvatar from "@/entities/chat/ui/ChatAvatar.vue";

defineProps<{
  chat: Chat;
  activeChatId: string | null;
}>();

const emit = defineEmits<{
  (e: "setChat", chat: Chat): void;
}>();
</script>

<style scoped></style>
