<template>
  <div>
    <textarea
      :id="id"
      v-model="modelValue"
      :placeholder="label"
      class="p-1 w-full text-sm rounded-sm resize-none outline-none"
      @keydown.enter.exact.prevent="emit('submit')"
    />
    <label :for="id" class="sr-only">{{ label }}</label>
  </div>
</template>

<script setup lang="ts">
const modelValue = defineModel<string>({ required: true });

defineProps<{
  id: string;
  label: string;
}>();

const emit = defineEmits<{
  (e: "submit"): void;
}>();
</script>

<style scoped></style>
