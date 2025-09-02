import { useMutation, useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/store/authStore";
import type { UserProfile } from "@/types/types";
import {toastError} from "@/utils/toast";
import {useRouter} from "next/navigation";


export function useLoginPassword() {
    const router = useRouter()
    return useMutation<{ user?: UserProfile }, Error, { username: string; password: string }>({
        mutationFn: async (vars) => {
            const res = await fetch("/api/session/login/password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(vars),
            });
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                const msg = body?.error?.fa ?? body?.message ?? "ورود ناموفق بود";
                throw new Error(msg);
            }
            return res.json();
        },
        onSuccess: (data) => {
            if (data.user) useAuthStore.getState().setUser(data.user);
            router.refresh();
        },
        onError: (e) => toastError(e.message),
    });
}


export function useLoginOtp() {
    const setUser = useAuthStore((s) => s.setUser);
    const router = useRouter()
    return useMutation<{ user?: UserProfile }, Error, { username: string; otp: string }>({
        mutationFn: async (vars) => {
            const res = await fetch("/api/session/login/otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(vars),
            });
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                const msg = body?.error?.fa ?? body?.message ?? "ورود ناموفق بود";
                throw new Error(msg);
            }
            return res.json();
        },
        onSuccess: (data) => {
            if (data.user) setUser(data.user);
            router.refresh()
        },
        onError: (e) => toastError(e.message),
    });
}

export function useLogout() {
    const { setUser } = useAuthStore();
    const router = useRouter()
    return useMutation<void, Error, void>({
        mutationFn: async () => { await fetch("/api/session/logout", { method: "POST" }); },
        onSettled: () => {setUser(null);router.refresh()},
    });
}


export function useHydrateUser() {
    return useQuery<UserProfile, Error>({
        queryKey: ["session-me"],
        retry: false,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await fetch("/api/session/me", {
                credentials: "include",
                cache: "no-store",
            });
            if (!res.ok) throw new Error("unauth");
            const body = (await res.json()) as { user: UserProfile };
            return body.user;
        },
    });
}
