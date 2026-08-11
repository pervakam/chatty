<template>
  <div
    :class="[
      item.authorId === '0'
        ? 'ml-auto bg-light rounded-2xl rounded-br-none'
        : 'bg-white  rounded-2xl rounded-bl-none',
      'w-fit px-2 py-1 flex gap-4',
    ]"
  >
    <p class="whitespace-pre-wrap">{{ item.text }}</p>
    <div class="text-xs flex flex-col">
      <span
        v-if="item.createdAt"
        class="mt-auto text-secondary relative bottom-[-2px] right-[1px]"
      >
        {{ formatChatDate(item.createdAt) }}
      </span>
      <span
        v-if="item.errorText"
        class="mt-auto text-error relative bottom-[-2px] right-[1px]"
      >
        {{ item.errorText }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatChatDate } from "@/shared/lib/formatDate.ts";
import type {Message} from "@/entities/message/model/types.ts";

defineProps<{
  item: Message;
}>();
</script>

<style scoped></style>
