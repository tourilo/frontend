// src/hook/users/useUser.ts
import { useMutation } from "@tanstack/react-query";
import {
    verifyUser,
    sendOtp,
    registerUser,
    loginWithPassword,
    loginWithOtp,
    logoutApi, getProfile, updateProfile, sendChangePassOtp, changePassword,
} from "@/api/users/userService";

import { useAuthStore } from "@/store/authStore";
import type {
    VerifyUserPayload,
    VerifyUserResponse,
    SendOtpPayload,
    SendOtpResponse,
    RegisterUserPayload,
    RegisterUserResponse,
    TokenPair,
    UpdateUserPayload,
    SendChangePassOtpResponse,
    ChangePasswordResponse,
    ChangePasswordPayload,
} from "@/types/types";



export function useVerifyUser() {
    return useMutation<VerifyUserResponse, Error, VerifyUserPayload>({
        mutationFn: verifyUser,
    });
}

export function useSendOtp() {
    return useMutation<SendOtpResponse, Error, SendOtpPayload>({
        mutationFn: sendOtp,
    });
}

export function useRegisterUser() {
    return useMutation<RegisterUserResponse, Error, RegisterUserPayload>({
        mutationFn: registerUser,
    });
}


export function useLoginPassword() {
    const { setUser ,setTokens } = useAuthStore();

    return useMutation<TokenPair, Error, { username: string; password: string }>({
        mutationFn: ({ username, password }) => loginWithPassword(username, password),
        onSuccess: async ({ access_token, refresh_token }) => {
            setTokens(access_token, refresh_token);
            try {
                const profile = await getProfile();
                setUser(profile);
            } catch{}
        },
    });
}

export function useLoginOtp() {
    const { setTokens,setUser } = useAuthStore();

    return useMutation<TokenPair, Error, { username: string; otp: string }>({
        mutationFn: ({ username, otp }) => loginWithOtp(username, otp),
        onSuccess: async ({ access_token, refresh_token }) => {
            setTokens(access_token, refresh_token);
            try {
                const profile = await getProfile();
                setUser(profile);
            } catch {}
        },
    });
}

export function useLogout() {
    const { clearTokens } = useAuthStore();

    return useMutation({
        mutationFn: logoutApi,
        onSettled: () => clearTokens(),
    });
}

export function useUpdateProfile() {
    const { setUser } = useAuthStore();
    return useMutation<
        { message: { en: string; fa: string } },
        Error,
        UpdateUserPayload
        >({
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