<template>
  <div
    :class="[
      { border: border },
      errorText ? 'border-error' : 'border-primary',
      'rounded-sm relative',
    ]"
  >
    <input
      :required="required"
      :id="id"
      :value="modelValue"
      :type="
        inputType === 'password'
          ? focusedPassword
            ? 'text'
            : 'password'
          : 'text'
      "
      :placeholder="label"
      class="p-1 w-full text-sm rounded-sm"
      @keydown.space.prevent
      @input="onInput"
    />
    <label :for="id" class="sr-only">{{ label }}</label>
    <button
      v-if="inputType === 'password'"
      type="button"
      class="text-primary absolute top-1 right-2 cursor-pointer"
      @click="focusedPassword = !focusedPassword"
    >
      <IconEyeOff v-if="focusedPassword" />
      <IconEye v-else />
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import IconEye from "@/shared/ui/icons/IconEye.vue";
import IconEyeOff from "@/shared/ui/icons/IconEyeOff.vue";

const modelValue = defineModel<string>({ required: true });

defineProps<{
  required?: boolean;
  border?: boolean;
  id: string;
  errorText?: string | null;
  inputType: "text" | "password";
  label: string;
}>();

const focusedPassword = ref(false);

function onInput(e: Event) {
  const input = e.target as HTMLInputElement;
  modelValue.value = input.value.replace(/\s/g, "");
}
</script>

<style scoped></style>
