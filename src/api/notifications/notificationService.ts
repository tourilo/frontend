import apiClient from "@/lib/apiClient";
import type {
    GetNotificationsParams,
    GetNotificationsResponse,
    NotificationEntity,
    CreateNotificationPayload,
    UpdateNotificationPayload,
    UnreadCountResponse,
    BulkAllUsersPayload,
    BulkSpecificUsersPayload,
} from "@/types/types";

// ----- Admin / Manager scope (عمومی) -----

export const getNotifications = async (
    params: GetNotificationsParams
): Promise<GetNotificationsResponse> => {
    const { data } = await apiClient.get("/notifications", { params });
    return data;
};

export const getNotification = async (id: string): Promise<NotificationEntity> => {
    const { data } = await apiClient.get(`/notifications/${id}`);
    return data;
};

export const createNotification = async (
    payload: CreateNotificationPayload
): Promise<NotificationEntity> => {
    const { data } = await apiClient.post("/notifications", payload);
    return data;
};

export const updateNotification = async (
    id: string,
    payload: UpdateNotificationPayload
): Promise<NotificationEntity> => {
    const { data } = await apiClient.put(`/notifications/${id}`, payload);
    return data;
};

export const deleteNotification = async (id: string): Promise<void> => {
    await apiClient.delete(`/notifications/${id}`);
};

// ----- User scope -----

export const getUserNotifications = async (
    params: GetNotificationsParams
): Promise<GetNotificationsResponse> => {
    const { data } = await apiClient.get("/notifications/user/get-all", { params });
    return data;
};

export const getUserNotification = async (id: string): Promise<NotificationEntity> => {
    const { data } = await apiClient.get(`/notifications/user/${id}`);
    return data;
};

export const getUnreadCount = async (): Promise<UnreadCountResponse> => {
    const { data } = await apiClient.get("/notifications/unread/count");
    return data;
};

export const readAllUserNotifications = async (): Promise<void> => {
    await apiClient.post("/notifications/user/read-all");
};



export const sendBulkAllUsers = async (
    payload: BulkAllUsersPayload
): Promise<void> => {
    await apiClient.post("/notifications/bulk/all-users", payload);
};

export const sendBulkSpecificUsers = async (
    payload: BulkSpecificUsersPayload
): Promise<void> => {
    await apiClient.post("/notifications/bulk/specific-users", payload);
};
