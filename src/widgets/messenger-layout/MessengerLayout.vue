<template>
  <div class="flex gap-4 h-full">
    <aside
      class="h-full w-full lg:w-[400px]"
      :class="{ 'hidden lg:block': activeChatId }"
    >
      <ChatList
        :activeChatId="activeChatId"
        @setActiveChatId="setActiveChatId"
      />
    </aside>
    <main
      class="flex-1 w-full lg:max-w-[760px] mx-auto flex items-center justify-center px-2 pb-2 lg:p-0 relative"
      :class="{ 'hidden lg:flex': !activeChatId }"
    >
      <BaseButton
        type="button"
        class="text-primary absolute top-2 left-2 bg-white p-1 lg:hidden rounded-full w-14 h-14 flex items-center justify-center"
        @click="backToChatsList"
      >
        <IconBack />
      </BaseButton>
      <ChatWindow />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import ChatList from "@/widgets/chat-list/ChatList.vue";
import ChatWindow from "@/widgets/chat-window/ChatWindow.vue";
import { useRouter } from "vue-router";
import BaseButton from "@/shared/ui/BaseButton.vue";
import IconBack from "@/shared/ui/icons/IconBack.vue";

const router = useRouter();

const activeChatId = ref<string | null>(null);

const setActiveChatId = (id: string) => {
  activeChatId.value = id;
};

const backToChatsList = () => {
  activeChatId.value = null;
  router.push("/");
};
</script>

<style scoped></style>
