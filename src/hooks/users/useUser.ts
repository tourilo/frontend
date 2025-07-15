// src/hook/users/useUser.ts
import { useMutation } from "@tanstack/react-query";
import {
    verifyUser,
    sendOtp,
    registerUser,
    loginWithPassword,
    loginWithOtp,
    logoutApi,
} from "@/api/users/userService";

import { useAuthStore } from "@/store/authStore";
import type {
    VerifyUserPayload,
    VerifyUserResponse,
    SendOtpPayload,
    SendOtpResponse,
    RegisterUserPayload,
    RegisterUserResponse, TokenPair,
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
    const { setTokens } = useAuthStore();

    return useMutation<TokenPair, Error, { username: string; password: string }>({
        mutationFn: ({ username, password }) => loginWithPassword(username, password),
        onSuccess: ({ access_token, refresh_token }) => {
            setTokens(access_token, refresh_token);
        },
    });
}

export function useLoginOtp() {
    const { setTokens } = useAuthStore();

    return useMutation<TokenPair, Error, { username: string; otp: string }>({
        mutationFn: ({ username, otp }) => loginWithOtp(username, otp),
        onSuccess: ({ access_token, refresh_token }) => {
            setTokens(access_token, refresh_token);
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
