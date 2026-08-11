import { useAuthStore } from "@/features/auth/model/authStore";

const BASE_URL = import.meta.env.VITE_BASE_URL ?? "/api";

async function request<T>(
  path: string,
  method: string,
  body?: unknown,
): Promise<T> {
  const authStore = useAuthStore();

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(authStore.token
        ? { Authorization: `Bearer ${authStore.token}` }
        : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message ?? "Ошибка запроса");
  }

  return data as T;
}

export const httpClient = {
  get: <T>(path: string) => request<T>(path, "GET"),
  post: <T>(path: string, body?: unknown) => request<T>(path, "POST", body),
};
