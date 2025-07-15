// src/api/users/userService.ts
import apiClient from "@/lib/apiClient";
import type {
    VerifyUserPayload,
    VerifyUserResponse,
    SendOtpPayload,
    SendOtpResponse,
    RegisterUserPayload,
    RegisterUserResponse,
} from "@/types/types";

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
    await apiClient.post("/users/logout");
};