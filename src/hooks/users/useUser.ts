import { useMutation } from "@tanstack/react-query";
import {
    verifyUser,
    sendOtp,
    registerUser,
    getProfile,
    updateProfile,
    sendChangePassOtp,
    changePassword,
} from "@/api/users/userService";

import { useAuthStore } from "@/store/authStore";
import type {
    VerifyUserPayload,
    VerifyUserResponse,
    SendOtpPayload,
    SendOtpResponse,
    RegisterUserPayload,
    RegisterUserResponse,
    UpdateUserPayload,
    SendChangePassOtpResponse,
    ChangePasswordResponse,
    ChangePasswordPayload,
    UserProfile,
} from "@/types/types";
import {useRouter} from "next/navigation";


/* ---------- Verify user ---------- */
export function useVerifyUser() {
    return useMutation<VerifyUserResponse, Error, VerifyUserPayload>({
        mutationFn: verifyUser,
    });
}

/* ---------- Send OTP ---------- */
export function useSendOtp() {
    return useMutation<SendOtpResponse, Error, SendOtpPayload>({
        mutationFn: sendOtp,
    });
}

/* ---------- Register user ---------- */
export function useRegisterUser() {
    return useMutation<RegisterUserResponse, Error, RegisterUserPayload>({
        mutationFn: registerUser,
    });
}



/* ---------- Login with password (inputs unchanged) ---------- */
export function useLoginPassword() {
    const { setUser } = useAuthStore();
    const router = useRouter()
    return useMutation<{ user?: UserProfile }, Error, { username: string; password: string }>({
        mutationFn: async ({ username, password }) => {
            const res = await fetch("/api/session/login/password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                const msg =
                    (body?.error?.fa as string) ??
                    (body?.message as string) ??
                    "ورود ناموفق بود";
                throw new Error(msg);
            }
            return res.json() as Promise<{ user?: UserProfile }>;
        },
        onSuccess: (data) => {
            if (data?.user) setUser(data.user);
            router.refresh()
        },
    });
}

/* ---------- Login with OTP (inputs unchanged) ---------- */
export function useLoginOtp() {
    const { setUser } = useAuthStore();
    const router = useRouter()
    return useMutation<{ user?: UserProfile }, Error, { username: string; otp: string }>({
        mutationFn: async ({ username, otp }) => {
            const res = await fetch("/api/session/login/otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, otp }),
            });
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                const msg =
                    (body?.error?.fa as string) ??
                    (body?.message as string) ??
                    "ورود ناموفق بود";
                throw new Error(msg);
            }
            return res.json() as Promise<{ user?: UserProfile }>;
        },
        onSuccess: (data) => {
            if (data?.user) setUser(data.user);
            router.refresh()
        },
    });
}

/* ---------- Logout (no input) ---------- */
export function useLogout() {
    const { setUser } = useAuthStore();
    const router = useRouter()
    return useMutation<void, Error, void>({
        mutationFn: async () => {
            await fetch("/api/session/logout", { method: "POST" });
        },
        onSettled: () => {setUser(null); router.refresh()},
    });
}

/* ---------- Update profile ---------- */
export function useUpdateProfile() {
    const { setUser } = useAuthStore();
    return useMutation<{ message: { en: string; fa: string } }, Error, UpdateUserPayload>({
        mutationFn: (payload) => updateProfile(payload),
        onSuccess: async () => {
            try {
                const profile = await getProfile();
                setUser(profile);
            } catch {}
        },
    });
}

export function useSendChangePassOtp() {
    return useMutation<SendChangePassOtpResponse, Error, void>({
        mutationFn: () => sendChangePassOtp(),
    });
}

export function useChangePassword() {
    return useMutation<ChangePasswordResponse, Error, ChangePasswordPayload>({
        mutationFn: (payload) => changePassword(payload),
    });
}
