import { create, StateCreator } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import Cookies from "js-cookie";
import { UserProfile } from "@/types/types";

interface AuthState {
    accessToken: string | null;
    refreshToken: string | null;
    user: UserProfile | null;
    setTokens: (a: string, r: string) => void;
    setUser: (u: UserProfile) => void;
    clearTokens: () => void;
}

const useBaseStore: StateCreator<AuthState> = (set) => ({
    accessToken: Cookies.get("accessToken") ?? null,
    refreshToken: Cookies.get("refreshToken") ?? null,
    user: null,

    setTokens: (access, refresh) => {
        Cookies.set("accessToken", access,  { secure: true, sameSite: "strict", path: "/" });
        Cookies.set("refreshToken", refresh, { secure: true, sameSite: "strict", path: "/" });
        set({ accessToken: access, refreshToken: refresh });
    },

    setUser: (user) => set({ user }),

    clearTokens: () => {
        Cookies.remove("accessToken");
        Cookies.remove("refreshToken");
        set({ accessToken: null, refreshToken: null, user: null });
    },
});

export const useAuthStore = create<AuthState>()(
    persist(useBaseStore, {
        name: "auth-user",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ user: state.user }),
    })
);
