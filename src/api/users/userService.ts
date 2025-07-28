// src/api/users/userService.ts
import apiClient from "@/lib/apiClient";
import type {
    VerifyUserPayload,
    VerifyUserResponse,
    SendOtpPayload,
    SendOtpResponse,
    RegisterUserPayload,
    RegisterUserResponse,
    UserProfile,
    UpdateUserPayload,
    SendChangePassOtpResponse,
    ChangePasswordResponse,
    ChangePasswordPayload,
} from "@/types/types";
import {useAuthStore} from "@/store/authStore";

export async function verifyUser(
    payload: VerifyUserPayload
): Promise<VerifyUserResponse> {
    const res = await apiClient.post("/users/verify-user", payload);
    return res.data;
}

export async function sendOtp(
    payload: SendOtpPayload
): Promise<SendOtpResponse> {
    const res = await apiClient.post("/users/send-otp", payload);
    return res.data;
}

export async function registerUser(
    payload: RegisterUserPayload
): Promise<RegisterUserResponse> {
    const res = await apiClient.post("/users/register", payload);
    return res.data;
}

export const loginWithPassword = async (username: string, password: string) => {
    const { data } = await apiClient.post("/users/login", { username, password });
    return data;
};

export const loginWithOtp = async (username: string, otp: string) => {
    const { data } = await apiClient.post("/users/otp-login", { username, otp });
    return data;
};

export const refreshToken = async (refreshToken: string) => {
    const { data } = await apiClient.post(
        "/users/refresh",
        null,
        { headers: { Authorization: `Bearer ${refreshToken}` } }
    );
    return data;
};

export const logoutApi = async () => {
    const { refreshToken } = useAuthStore.getState();
    await apiClient.post(
        "/users/logout",
        null,
        {
            headers: { Authorization: `Bearer ${refreshToken}` },
        }
    );
};

export const getProfile = async (): Promise<UserProfile> => {
    const { data } = await apiClient.get("/users/profile");
    return data;
};

export const updateProfile = async (payload: UpdateUserPayload) => {
    const { data } = await apiClient.put("/users/update", payload);
    return data;
};

export const sendChangePassOtp = async (): Promise<SendChangePassOtpResponse> => {
    const { data } = await apiClient.post("/users/change-password/send-otp");
    return data;
};

export const changePassword = async (
    payload: ChangePasswordPayload
): Promise<ChangePasswordResponse> => {
    const { data } = await apiClient.post("/users/change-password/new-password", payload);
    return data;
};