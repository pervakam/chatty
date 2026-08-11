<template>
  <div class="w-full h-screen flex justify-center items-center">
    <LoginForm
      v-model:login="login"
      v-model:password="password"
      v-model:errorText="error"
      @authorization="authorization"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import LoginForm from "@/features/auth/ui/LoginForm.vue";
import { useAuthStore } from "@/features/auth/model/authStore.ts";
import { storeToRefs } from "pinia";

const authStore = useAuthStore();

const { error } = storeToRefs(authStore);

const login = ref("");
const password = ref("");

const authorization = async () => {
  await authStore.login(login.value, password.value);
};
</script>

<style scoped></style>
