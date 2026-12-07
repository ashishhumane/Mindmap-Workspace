import axios from "axios";

export type Role = "student" | "teacher";

export interface Account {
  id: number;
  name: string;
  email: string;
  role: Role;
  grade: 9 | 10 | null;
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api/v1",
  withCredentials: true,
});

export function apiError(error: unknown, fallback: string) {
  if (!axios.isAxiosError(error)) return fallback;
  const detail: unknown = error.response?.data?.detail;
  return typeof detail === "string" ? detail : fallback;
}

export default api;
