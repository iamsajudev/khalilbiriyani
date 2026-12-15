import { create } from "zustand";
import { apiRequest, unwrapData } from "@/lib/api";

export type CustomerUser = {
  id: string;
  name: string;
  email: string;
};

type AuthStore = {
  user: CustomerUser | null;
  setUser: (user: CustomerUser | null) => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

function displayNameFromEmail(email: string) {
  const localPart = email.split("@")[0] ?? email;
  return localPart
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function userFromPayload(payload: unknown, fallbackEmail = ""): CustomerUser | null {
  const data = unwrapData<Record<string, unknown>>(payload);
  if (!data) return null;
  const user = (data.user ?? data.customer ?? data) as Record<string, unknown>;
  const email = String(user.email ?? fallbackEmail);
  if (!email) return null;
  return {
    id: String(user.id ?? email),
    name: String(user.name ?? displayNameFromEmail(email)),
    email,
  };
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  signIn: async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const payload = await apiRequest<unknown>("auth/login", {
      method: "POST",
      body: JSON.stringify({ email: normalizedEmail, password }),
    });
    const user = userFromPayload(payload, normalizedEmail);
    if (!user) {
      throw new Error("The API signed in but did not return a customer profile.");
    }
    set({ user });
  },
  signUp: async (name, email, password) => {
    await apiRequest<unknown>("auth/register", {
      method: "POST",
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        password_confirmation: password,
      }),
    });
  },
  signOut: async () => {
    await apiRequest<unknown>("auth/logout", { method: "POST" });
    set({ user: null });
  },
}));

export { userFromPayload };
