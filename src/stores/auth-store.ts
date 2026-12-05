import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type MockUser = {
  id: string;
  name: string;
  email: string;
};

type AuthStore = {
  user: MockUser | null;
  signIn: (email: string) => void;
  signUp: (name: string, email: string) => void;
  signOut: () => void;
};

function displayNameFromEmail(email: string) {
  const localPart = email.split("@")[0] ?? email;
  return localPart
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      signIn: (email) => {
        const normalizedEmail = email.trim().toLowerCase();
        set({
          user: {
            id: normalizedEmail,
            name: displayNameFromEmail(normalizedEmail),
            email: normalizedEmail,
          },
        });
      },
      signUp: (name, email) => {
        const normalizedEmail = email.trim().toLowerCase();
        set({
          user: {
            id: normalizedEmail,
            name: name.trim(),
            email: normalizedEmail,
          },
        });
      },
      signOut: () => set({ user: null }),
    }),
    {
      name: "khalil-biryani-house-demo-user",
      storage: createJSONStorage(() => window.localStorage),
      partialize: (state) => ({ user: state.user }),
      skipHydration: true,
    },
  ),
);
