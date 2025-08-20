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
    birthday?: string;
    password?: string;
}


export type NotificationPriority = "low" | "normal" | "high" | "urgent";
export type NotificationType = "general" | "info" | "success" | "warning" | "error";

export interface NotificationEntity {
    id: string;
    title: string;
    message: string;
    is_read: boolean;
    priority: NotificationPriority;
    type: NotificationType;
    link: string | null;
    receiver_id: string;
    sender_id: string;
    created_at: string;
    updated_at: string | null;
    expires_at?: string | null;
}

export interface Pageable {
    has_next: boolean;
    has_prev: boolean;
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
}

export interface GetNotificationsParams {
    page?: number;
    page_size?: number;
}

export interface GetNotificationsResponse {
    content: NotificationEntity[];
    pageable: Pageable;
}

export interface CreateNotificationPayload {
    title: string;
    message: string;
    receiver_id?: string;
    priority?: NotificationPriority;
    type?: NotificationType;
    link?: string | null;
    expires_at?: string | null;
    is_read?: boolean;
}

export interface UpdateNotificationPayload {
    title?: string;
    message?: string;
    is_read?: boolean;
    priority?: NotificationPriority;
    type?: NotificationType;
    link?: string | null;
    expires_at?: string | null;
    receiver_id?: string;
}

export interface UnreadCountResponse {
    count: number;
}

export interface BulkAllUsersPayload {
    title: string;
    message: string;
    priority?: NotificationPriority;
    type?: NotificationType;
    is_read?: boolean;
    link?: string | null;
    expires_at?: string | null;
}

export interface BulkSpecificUsersPayload extends BulkAllUsersPayload {
    receiver_ids: string[];
}

export interface AnswerEntity {
    id: string;
    exam_id: string;
    question_id: string;
    question_title: string;
    answer: string;
    attempt_no: number;
    user_id: string;
    submitted_at: string;
    updated_at: string | null;
}

export interface CreateAnswerPayload {
    exam_id: string;
    question_id: string;
    answer: string;
    question_title: string;
}

export interface LatestAnswersResponse {
    answers: AnswerEntity[];
    count_of_answer: number;
    is_filled: boolean;
    total_questions: number;
}

export interface LatestAnswerByQuestionResponse {
    answer: AnswerEntity | null;
    attempt_no: number;
}


export type PageSection = {
    id: string;
    title: string;
    sections: Record<string, unknown>;
};

export type PageSectionListQuery = {
    title?: string;
    page?: number;
    page_size?: number;
};

export type GetPageSectionsResponse = {
    content: PageSection[];
    pageable: Pageable;
};

export type CreatePageSectionPayload = {
    title: string;
    sections: Record<string, unknown>;
};

export type UpdatePageSectionPayload = {
    title: string;
    sections: Record<string, unknown>;
};


// --- Plans ---

export interface PlanDay {
    day: number;
    title?: string | null;
    date?: string | null;
    activities: string[];
}

export interface Plan {
    id: string;
    user_id?: string | null;

    title: string;
    description?: string | null;

    category?: string | null;
    origin?: string | null;
    destination?: string | null;


    start_date?: string | null;

    duration_days?: number | null;
    duration_nights?: number | null;

    accommodation?: string | null;
    facilities?: string[] | null;
    required_items?: string[] | null;

    transport?: string | null;
    transportation?: string | null;

    group_size?: number | null;

    difficulty?: string | null;
    difficulty_level?: string | null;

    settlement?: string | null;

    latitude?: number | null;
    longitude?: number | null;
    main_image_url?: string | null;

    rating?: number | null;
    rating_count?: number | null;
    number_of_reviews?: number | null;

    days?: PlanDay[];
}

export interface PlanWithLike extends Plan {
    is_liked: boolean;
}


export interface PagedResponse<T> {
    content: T[];
    pageable: Pageable;
}

export interface GetPlansParams {
    page?: number;
    page_size?: number;
    title?: string;
    origin?: string;
    destination?: string;
    category?: string;
}

export interface GetUserPlansParams extends GetPlansParams {
    start_date_from?: string;
    start_date_to?: string;
}

export type UpdatePlanPayload = Partial<
    Omit<
        Plan,
        | "id"
        | "user_id"
        | "rating"
        | "rating_count"
        | "number_of_reviews"
        >
    >;

export interface GeneratePlanResponse {
    id: string;
    message?: {
        en?: string;
        fa?: string;
    };
}

// --- Destination

export interface Destination {
    id: string;
    title: string;
    description: string;
    main_image_url: string;
    gallery_images: string[];
    latitude: number;
    longitude: number;
    required_items: string[];
    facilities: string[];
}


export interface CreateDestinationDto {
    title: string;
    description: string;
    main_image_url: string;
    gallery_images: string[];
    latitude: number;
    longitude: number;
    required_items: string[];
    facilities: string[];
}

export interface UpdateDestinationDto {
    title?: string;
    description?: string;
    main_image_url?: string;
    gallery_images?: string[];
    latitude?: number;
    longitude?: number;
    required_items?: string[];
    facilities?: string[];
}

export interface GetDestinationsParams {
    title?: string;
    page?: number;
    page_size?: number;
}

export interface GetDestinationsResponse {
    content: Destination[];
    pageable: Pageable;
}


export type MediaUploadResponse = {
    filename: string;
    height: number;
    message: { en: string; fa: string };
    mime: string;
    relative_path: string;
    size_bytes: number;
    url: string;
    width: number;
};

export type MediaRemoveRequest = {
    url: string;
};


export type MediaRemoveResponse = {
    message?: { en?: string; fa?: string };
} & Record<string, unknown>;

