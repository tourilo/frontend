// src/hooks/contacts/useContactMessages.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
    ContactMessage,
    CreateContactMessageDto,
    GetContactMessagesParams,
    PagedResponse,
} from "@/types/types";
import {
    createContactMessage,
    getContactMessage,
    getContactMessages,
    deleteContactMessage,
} from "@/api/contacts/contactMessageService";

/** List */
export function useContactMessages(
    params: GetContactMessagesParams,
    enabled: boolean = true
) {
    return useQuery<PagedResponse<ContactMessage>, Error>({
        queryKey: ["contact-messages", params],
        queryFn: () => getContactMessages(params),
        enabled,
    });
}

export function useContactMessage(id?: string, enabled: boolean = true) {
    return useQuery<ContactMessage, Error>({
        queryKey: ["contact-message", id],
        queryFn: () => getContactMessage(id as string),
        enabled: !!id && enabled,
    });
}

export function useCreateContactMessage() {
    const qc = useQueryClient();
    return useMutation<void, Error, CreateContactMessageDto>({
        mutationFn: (body) => createContactMessage(body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["contact-messages"] });
        },
    });
}

export function useDeleteContactMessage() {
    const qc = useQueryClient();
    return useMutation<void, Error, string>({
        mutationFn: (id) => deleteContactMessage(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["contact-messages"] });
        },
    });
}
