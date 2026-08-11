<template>
  <div class="w-14 h-14 rounded-full relative">
    <img
      :src="avatar"
      :alt="name"
      class="object-cover w-full h-full rounded-full"
    />
    <div
      v-if="online"
      class="absolute bottom-0 right-0 rounded-full w-3.5 h-3.5 border-[2px] border-solid border-white bg-primary"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  avatar: string;
  name: string;
  online: boolean;
}>();
</script>

<style scoped></style>
