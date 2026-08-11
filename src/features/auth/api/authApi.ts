import { httpClient } from "@/shared/api/httpClient";
import type { User } from "@/entities/user/model/types";

interface LoginPayload {
  login: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

export async function loginRequest(
  payload: LoginPayload,
): Promise<LoginResponse> {
  return httpClient.post("/auth", payload);
}

export async function getUser(): Promise<{ user: User }> {
  return httpClient.get("/user");
}
