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