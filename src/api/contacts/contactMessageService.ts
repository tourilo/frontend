// src/api/contacts/contactMessageService.ts
import apiClient from "@/lib/apiClient";
import type {
    ContactMessage,
    CreateContactMessageDto,
    GetContactMessagesParams,
    PagedResponse,
} from "@/types/types";

const BASE = "/contact-messages";

/** Create (no response shape was guaranteed -> treat as void) */
export async function createContactMessage(
    payload: CreateContactMessageDto
): Promise<void> {
    await apiClient.post(BASE, payload);
}

/** List (paged) */
export async function getContactMessages(
    params: GetContactMessagesParams = {}
): Promise<PagedResponse<ContactMessage>> {
    const { data } = await apiClient.get<PagedResponse<ContactMessage>>(BASE, {
        params,
    });
    return data;
}

/** Get one (API wraps the object in { message: {...} }) */
export async function getContactMessage(id: string): Promise<ContactMessage> {
    const { data } = await apiClient.get<{ message: ContactMessage }>(
        `${BASE}/${id}`
    );
    return data.message;
}

/** Delete */
export async function deleteContactMessage(id: string): Promise<void> {
    await apiClient.delete(`${BASE}/${id}`);
}
