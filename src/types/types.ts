// types/types.ts

export interface VerifyUserPayload {
    username: string;
}

export interface VerifyUserResponse {
    system_user: boolean;
}

export interface SendOtpPayload {
    username: string;
}

export interface SendOtpResponse {
    message: string;
}

export interface RegisterUserPayload {
    password: string;
}

export interface RegisterUserResponse {
    msg: string;
}

export interface TokenPair {
    access_token: string;
    refresh_token: string;
}

export interface UserProfile {
    age: number | null;
    email: string | null;
    first_name: string | null;
    last_name: string | null;
    id: string;
    birthday:string | null;
    role: "user" | "admin" | "manager" | string;
    username: string;
}

export interface UpdateUserPayload {
    first_name?: string | null;
    last_name?: string | null;
    gender?: number | null;
    birthday?:string | null;
    email?: string | null;
}

export interface GenericMessage {
    message: { en: string; fa: string };
}

export type SendChangePassOtpResponse = GenericMessage;

export interface ChangePasswordPayload {
    otp: string;
    new_password: string;
}

export type ChangePasswordResponse = GenericMessage;