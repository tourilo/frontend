// src/api/users/userService.ts
import apiClient from "@/lib/apiClient";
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
    ChangePasswordPayload, UserProfile, CreateAdminPayload, GetAdminResponse, AdminListQuery, UpdateAdminPayload,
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

export const refreshToken = async (refreshToken: string) => {
    const { data } = await apiClient.post(
        "/users/refresh",
        null,
        { headers: { Authorization: `Bearer ${refreshToken}` } }
    );
    return data;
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

export async function createAdmin(payload: CreateAdminPayload): Promise<void> {
    await apiClient.post("/users/create-admin", payload);
}

export async function getAdmins(params: AdminListQuery): Promise<GetAdminResponse> {
    const { data } = await apiClient.get<GetAdminResponse>("/users/admins", { params });
    return data;
}

export async function updateAdmin(payload: UpdateAdminPayload): Promise<void> {
    await apiClient.put("/users/update-admin", payload);
}

export async function deleteAdmin(adminId: string): Promise<void> {
    await apiClient.delete(`/users/delete-admin/${adminId}`);
}