import { create } from "zustand";
import Cookies from "js-cookie";

interface AuthState {
    accessToken: string | null;
    refreshToken: string | null;
    setTokens: (access: string, refresh: string) => void;
    clearTokens: () => void;
}


const initialAccess  = Cookies.get("accessToken")  ?? null;
const initialRefresh = Cookies.get("refreshToken") ?? null;

export const useAuthStore = create<AuthState>((set) => ({
    accessToken: initialAccess,
    refreshToken: initialRefresh,
    setTokens: (access, refresh) => {
        Cookies.set("accessToken", access,  { secure: true, sameSite: "strict", path: "/" });
        Cookies.set("refreshToken", refresh, { secure: true, sameSite: "strict", path: "/" });
        set({ accessToken: access, refreshToken: refresh });
    },
    clearTokens: () => {
        Cookies.remove("accessToken");
        Cookies.remove("refreshToken");
        set({ accessToken: null, refreshToken: null });
    },
}));
