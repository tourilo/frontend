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
    gender: "male" | "female";
    id: string;
    birthday:string | null;
    role: "user" | "admin" | "manager" | string;
    username: string;
}

export interface UpdateUserPayload {
    first_name?: string | null;
    last_name?: string | null;
    gender?: string | null;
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


export type QuestionKind =
    | "numeric"
    | "single_choice"
    | "multiple_choice"
    | "range"
    | "string"
    | "date";


export interface CreateQuestionPayload {
    question_title: string;
    question_type: QuestionKind;
    options?: string[];
}


export interface UpdateQuestionPayload {
    question_title?: string;
    options?: string[];
    question_type?: QuestionKind;
}


export interface Question {
    id: string;
    question_title: string;
    question_type: QuestionKind;
    options?: string[];
    created_at: string;
    updated_at: string | null;
}


export interface Pageable {
    page: number;
    page_size: number;
    has_next: boolean;
    has_prev: boolean;
    total_items: number;
    total_pages: number;
}


export interface GetQuestionsResponse {
    content: Question[];
    pageable: Pageable;
}


export interface QuestionTypesResponse {
    question_types: QuestionKind[];
}

/* ========== Examination ========== */


export interface CreateExamPayload {
    title: string;
    question_ids: string[];
}


export interface UpdateExamPayload {
    title?: string;
    question_ids?: string[];
}


export interface Examination {
    id: string;
    title: string;
    default_examination:boolean;
    questions: Question[];
    created_at: string;
    updated_at: string | null;
}


export interface GetExamsResponse {
    content: Examination[];
    pageable: Pageable;
}

export interface CreateAdminPayload {
    username: string;
    password: string;
}

export interface AdminUser {
    id: string;
    username: string;
    role: "admin";
    first_name: string | null;
    last_name: string | null;
    email: string | null;
    age: number | null;
}

export interface AdminListQuery {
    page?: number;
    page_size?: number;
    username?: string;
}

export interface GetAdminResponse {
    content: AdminUser[];
    pageable: Pageable;
}

export interface UpdateAdminPayload {
    admin_id: string;
    username?: string;
    first_name?: string;
    last_name?: string;
    email?: string;
    gender?: "male" | "female" | "other";
    birthday?: string; // ISO YYYY-MM-DD
    password?: string;
}