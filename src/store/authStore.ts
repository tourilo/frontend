import { create } from "zustand";
import type { UserProfile } from "@/types/types";

interface AuthState {
    user: UserProfile | null;
    setUser: (u: UserProfile | null) => void;
    isAuthenticated: boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    setUser: (u) => set({ user: u }),
    get isAuthenticated() {
        return !!get().user;
    },
}));
