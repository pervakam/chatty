<template>
  <button
    :type="type"
    :class="[
      isDisabled ? 'bg-secondary cursor-not-allowed' : 'cursor-pointer',
      'bg-primary',
    ]"
    :disabled="isDisabled"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps<{
  type: "button" | "submit";
  isDisabled?: boolean;
}>();
</script>

<style scoped></style>
