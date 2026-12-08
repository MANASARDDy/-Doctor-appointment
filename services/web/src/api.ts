import { Appointment, Doctor, User } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";
const TOKEN_KEY = "carely.session";

export const session = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  setToken: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body) headers.set("Content-Type", "application/json");
  const token = session.getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (response.status === 204) return undefined as T;
  const result = (await response.json()) as T & { error?: string };
  if (!response.ok) {
    if (response.status === 401 && token) session.clear();
    throw new Error(result.error || "Something went wrong. Please try again.");
  }
  return result;
}

export const api = {
  doctors: (specialty = "", search = "") => {
    const query = new URLSearchParams();
    if (specialty) query.set("specialty", specialty);
    if (search) query.set("search", search);
    return request<{ doctors: Doctor[] }>(`/doctors${query.size ? `?${query}` : ""}`);
  },
  doctor: (id: string) => request<{ doctor: Doctor }>(`/doctors/${id}`),
  slots: (id: string, date: string) =>
    request<{ date: string; slots: string[] }>(`/doctors/${id}/slots?date=${encodeURIComponent(date)}`),
  signup: (name: string, email: string, password: string) =>
    request<{ token: string; user: User }>("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),
  login: (email: string, password: string) =>
    request<{ token: string; user: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  logout: () => request<void>("/auth/logout", { method: "POST" }),
  me: () => request<{ user: User }>("/auth/me"),
  appointments: () => request<{ appointments: Appointment[] }>("/appointments"),
  book: (doctorId: string, date: string, time: string) =>
    request<{ appointment: Appointment }>("/appointments", {
      method: "POST",
      body: JSON.stringify({ doctorId, date, time }),
    }),
  cancel: (id: string) => request<{ appointment: Appointment }>(`/appointments/${id}`, { method: "DELETE" }),
};
