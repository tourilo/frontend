"use client";

import {
    useMutation,
    useQuery,
    useQueryClient,
    keepPreviousData,
} from "@tanstack/react-query";
import {
    getNotifications,
    getNotification,
    createNotification,
    updateNotification,
    deleteNotification,
    getUserNotifications,
    getUserNotification,
    getUnreadCount,
    readAllUserNotifications,
    sendBulkAllUsers,
    sendBulkSpecificUsers,
} from "@/api/notifications/notificationService";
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

// ----- Queries -----

export function useNotifications(params: GetNotificationsParams) {
    return useQuery<GetNotificationsResponse, Error>({
        queryKey: ["notifications", params],
        queryFn: () => getNotifications(params),
        placeholderData: keepPreviousData,
        staleTime: 60 * 1000,
    });
}

export function useNotification(id: string | undefined) {
    return useQuery<NotificationEntity, Error>({
        queryKey: ["notification", id],
        queryFn: () => getNotification(id as string),
        enabled: !!id,
        staleTime: 60 * 1000,
    });
}

export function useUserNotifications(params: GetNotificationsParams) {
    return useQuery<GetNotificationsResponse, Error>({
        queryKey: ["user-notifications", params],
        queryFn: () => getUserNotifications(params),
    });
}

export function useUserNotification(id: string | undefined) {
    return useQuery<NotificationEntity, Error>({
        queryKey: ["user-notification", id],
        queryFn: () => getUserNotification(id as string),
        enabled: !!id,
        staleTime: 0,
    });
}

export function useUnreadCount(enabled: boolean = true) {
    return useQuery<UnreadCountResponse, Error>({
        queryKey: ["unread-count"],
        queryFn: () => getUnreadCount(),
        refetchInterval: 30_000,
        staleTime: 15_000,
        enabled,
    });
}

// ----- Mutations -----

export function useCreateNotification() {
    const qc = useQueryClient();
    return useMutation<NotificationEntity, Error, CreateNotificationPayload>({
        mutationFn: createNotification,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["notifications"] });
            qc.invalidateQueries({ queryKey: ["user-notifications"] });
            qc.invalidateQueries({ queryKey: ["unread-count"] });
        },
    });
}

export function useUpdateNotification(id: string) {
    const qc = useQueryClient();
    return useMutation<NotificationEntity, Error, UpdateNotificationPayload>({
        mutationFn: (payload) => updateNotification(id, payload),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["notification", id] });
            qc.invalidateQueries({ queryKey: ["notifications"] });
            qc.invalidateQueries({ queryKey: ["user-notifications"] });
            qc.invalidateQueries({ queryKey: ["unread-count"] });
        },
    });
}

export function useDeleteNotification() {
    const qc = useQueryClient();
    return useMutation<void, Error, string>({
        mutationFn: (id) => deleteNotification(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["notifications"] });
            qc.invalidateQueries({ queryKey: ["user-notifications"] });
            qc.invalidateQueries({ queryKey: ["unread-count"] });
        },
    });
}

export function useReadAllUserNotifications() {
    const qc = useQueryClient();
    return useMutation<void, Error>({
        mutationFn: readAllUserNotifications,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["user-notifications"] });
            qc.invalidateQueries({ queryKey: ["unread-count"] });
        },
    });
}

export function useSendBulkAllUsers() {
    const qc = useQueryClient();
    return useMutation<void, Error, BulkAllUsersPayload>({
        mutationFn: sendBulkAllUsers,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["notifications"] });
            qc.invalidateQueries({ queryKey: ["user-notifications"] });
            qc.invalidateQueries({ queryKey: ["unread-count"] });
        },
    });
}

export function useSendBulkSpecificUsers() {
    const qc = useQueryClient();
    return useMutation<void, Error, BulkSpecificUsersPayload>({
        mutationFn: sendBulkSpecificUsers,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["notifications"] });
            qc.invalidateQueries({ queryKey: ["user-notifications"] });
            qc.invalidateQueries({ queryKey: ["unread-count"] });
        },
    });
}
