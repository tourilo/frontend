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
    birthday: string | null;
    role: "user" | "admin" | "manager" | string;
    username: string;
    profile_image: string | null;
}

export interface UpdateUserPayload {
    first_name?: string | null;
    last_name?: string | null;
    gender?: string | null;
    birthday?: string | null;
    email?: string | null;
    profile_image?: string | null;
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

    suggested_price?:string | null;
    settlement?: string | null;

    latitude?: number | null;
    longitude?: number | null;
    main_image_url?: string | null;

    rating?: number | null;
    rating_count?: number | null;
    number_of_reviews?: number | null;

    days?: PlanDay[];
    is_liked?: boolean;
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
    tours?:Tour[];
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


// --- Tour core type
export interface Tour {
    id: string;

    title: string;
    description?: string;

    start_date?: string ;                // ISO
    duration_days?: number;
    duration_nights?: number;

    group_size?: number;

    difficulty?: string;                // "2/5" | ...
    difficulty_description?: string;
    difficulty_level?: string;          // "آسان" | ...

    transport?: string;                 // متن نمایشی حمل‌ونقل
    transportation?: string;            // توضیح کامل‌تر

    settlement?: string;                // محل اقامت
    accommodation?: string;

    origin?: string;
    destination?: string;
    destination_id?: string | null;

    category?: string;                  // "جنگل" | ...
    tour_category?: string;             // "event" | ...

    rating: number;                     // 0.0
    rating_count: number;
    count_of_comments:number; // 0
    number_of_reviews: number;          // 0

    main_image_url?: string;
    gallery_images?: string[];

    enabled?: boolean;

    required_items?: string[];
    facilities?: string[];

    latitude?: number;
    longitude?: number;

    price?: string | number;

    is_liked?: boolean;

    button_link?:string;
    button_name?:string;
}

// ایجاد/ویرایش
export type CreateTourDto = Omit<
    Tour,
    "id" | "rating" | "rating_count" | "number_of_reviews" | "is_liked"
    >;

export type UpdateTourDto = Partial<CreateTourDto>;

// فیلترهای لیست
export type GetToursParams = {
    page?: number;
    page_size?: number;
    title?: string;
    origin?: string;
    destination?: string;
    start_date_from?: string;
    start_date_to?: string;
    destination_id?: string;
    category?: string;
    tour_category?:string;
};

export type GeneratePlanQueued = {
    status: string;
    task_id: string;
};

export type PlanTaskPending = {
    status: string;
};

export type PlanTaskDone = {
    status: "done";
    code?: number; // معمولاً 201
    response: {
        id: string;
        message?: { en?: string; fa?: string };
    };
};

export type PlanTaskStatus = PlanTaskPending | PlanTaskDone;


export type FavoriteToggleDto = {
    id: string;
    like: boolean;
};

export type GetFavoritesParams = {
    page?: number;
    page_size?: number;
    title?: string;
};


export type GptModel =
    | "o3"
    | "o1"
    | "gpt-4.1"
    | "gpt-4.1-mini"
    | "gpt-4o"
    | "gpt-4o-mini"
    | "gpt-5.1"
    | "gpt-5.1-mini";

export const GPT_MODEL_OPTIONS: { value: GptModel; label: string }[] = [
    { value: "o3", label: "OpenAI o3 (Default)" },
    { value: "o1", label: "OpenAI o1" },
    { value: "gpt-4.1", label: "GPT-4.1" },
    { value: "gpt-4.1-mini", label: "GPT-4.1 Mini" },
    { value: "gpt-4o", label: "GPT-4o" },
    { value: "gpt-4o-mini", label: "GPT-4o Mini" },
    { value: "gpt-5.1", label: "GPT-5.1" },
    { value: "gpt-5.1-mini", label: "GPT-5.1 Mini" },
];

export interface Prompt {
    id: string;
    text: string;
    gpt_model?: GptModel | null;
    user_id?: string | null;
    created_at?: string; // ISO
}

export interface CreatePromptDto {
    text: string;
    gpt_model?: GptModel;
}
export interface UpdatePromptDto {
    text: string;
    gpt_model?: GptModel;
}

export interface GetPromptsParams {
    page?: number;
    page_size?: number;
    created_from?: string; // ISO یا YYYY-MM-DD
    created_to?: string;   // ISO یا YYYY-MM-DD
    text?:string;
}

// src/types/types.ts
export interface ContactMessage {
    id: string;
    full_name: string;
    phone_number: string;
    message: string;
    submitted_at: string; // ISO
}

export interface CreateContactMessageDto {
    full_name: string;
    phone_number: string;
    message: string;
}

export interface GetContactMessagesParams {
    page?: number;
    page_size?: number;
    phone_number?: string; // supports partial match e.g. 0938149
    full_name?: string;    // supports partial match e.g. John
}

export type EntityType = "tour" | "plan";

export interface Comment {
    id: string;
    entity_id: string;
    entity_type: EntityType;
    text: string;
    validate: boolean;
    created_at: string;
    check: boolean;
    full_name: string;
    profile_image: string | null;
}

export interface CreateCommentDto {
    entity_type: EntityType;
    entity_id: string;
    text: string;
}

export interface GetCommentsParams {
    page?: number;
    page_size?: number;
    entity_type?: EntityType;
    entity_id?: string;
}


export type RatingEntityType = "tour" | "plan";

export interface CreateRatingDto {
    entity_type: RatingEntityType;
    entity_id: string;
    rate: number;
}

export interface DeleteRatingDto {
    entity_type: RatingEntityType;
    entity_id: string;
}


export interface RatingSummary {
    entity_id: string;
    entity_type: RatingEntityType;
    rating: number;
    rating_count: number;
    user_rate: number;
}
