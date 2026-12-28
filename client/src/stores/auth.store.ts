import { create } from "zustand";

type User = {
  id: string;
  email: string;
  name: string | null;
  role: string;
  avatar_url: string | null;
};

type AuthStore = {
  user: User | null;
  setUser: (user: User | null) => void;
  clearUser: () => void;
};

export const useAuthStore = create<AuthStore>()((set) => ({
  user: null,
  setUser: (user) => set({ user: user }),
  clearUser: () => set({ user: null }),
}));
