<template>
  <form
    class="login-form flex flex-col w-96 lg:shadow-xl/20 rounded-lg p-6 h-screen lg:h-auto"
    @submit.prevent="emit('authorization')"
  >
    <div class="flex flex-col gap-6">
      <BaseInput
        required
        id="login"
        :error-text="errorText"
        input-type="text"
        label="Логин"
        border
        v-model="login"
      />
      <BaseInput
        required
        id="password"
        :error-text="errorText"
        input-type="password"
        label="Пароль"
        border
        v-model="password"
      />
    </div>
    <div class="min-h-6 flex items-center">
      <span class="text-error block text-xs">{{ errorText }}</span>
    </div>
    <BaseButton
      type="submit"
      :is-disabled="isDisabled"
      class="rounded-sm p-2 text-white mt-auto lg:mt-0"
    >
      <span>Авторизоваться</span>
    </BaseButton>
  </form>
</template>

<script setup lang="ts">
import { computed } from "vue";
import BaseInput from "@/shared/ui/BaseInput.vue";
import BaseButton from "@/shared/ui/BaseButton.vue";

const login = defineModel<string>("login", { required: true });
const password = defineModel<string>("password", { required: true });

defineProps<{
  errorText: string | null;
}>();

const emit = defineEmits<{
  (e: "authorization"): void;
}>();

const isDisabled = computed(() => {
  return !login.value.trim() || !password.value.trim();
});
</script>

<style scoped></style>
