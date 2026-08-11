<template>
  <div
    class="w-full h-screen bg-[url(/bg.webp)] bg-cover bg-center bg-no-repeat lg:p-4"
  >
    <MessengerLayout />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useAuthStore } from "@/features/auth/model/authStore.ts";
import { useChatStore } from "@/entities/chat/model/chatsStore.ts";
import MessengerLayout from "@/widgets/messenger-layout/MessengerLayout.vue";

const authStore = useAuthStore();
const chatStore = useChatStore();

onMounted(async () => {
  await authStore.getCurrentUser();
  await chatStore.getChatsList();
});
</script>

<style scoped></style>
