import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { User } from "@/entities/user/model/types";
import { getUser, loginRequest } from "../api/authApi";
import { useRouter, useRoute } from "vue-router";


export const useAuthStore = defineStore("authStore", () => {
  const token = ref<string | null>(localStorage.getItem("token"));
  const user = ref<User | null>(null);
  const error = ref<string | null>(null);
  const isLoading = ref(false);
  const isInitializing = ref(false);

  const isAuthenticated = computed(() => !!token.value);
  const router = useRouter();
  const route = useRoute();

  const login = async (loginValue: string, password: string) => {
    const redirectTo = typeof route.query.redirect === "string" ? route.query.redirect : "/";

    isLoading.value = true;
    error.value = null;
    try {
      const res = await loginRequest({ login: loginValue, password });
      token.value = res.token;
      user.value = res.user;
      localStorage.setItem("token", res.token);
      router.push(redirectTo);
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Не удалось выполнить вход'
    } finally {
      isLoading.value = false;
    }
  };

  const getCurrentUser = async () => {
    if (!token.value) return;
    isInitializing.value = true;
    try {
      const res = await getUser();
      user.value = res.user;
    } catch {
      logout();
    } finally {
      isInitializing.value = false;
    }
  };

  const logout = () => {
    token.value = null;
    user.value = null;
    localStorage.removeItem("token");
  };

  return {
    token,
    user,
    error,
    isLoading,
    isInitializing,
    isAuthenticated,
    login,
    logout,
    getCurrentUser,
  };
});
