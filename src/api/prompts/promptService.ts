import apiClient from "@/lib/apiClient";
import type { PagedResponse } from "@/types/types";
import type {
    Prompt,
    CreatePromptDto,
    UpdatePromptDto,
    GetPromptsParams,
} from "@/types/types";

const BASE = "/prompts";

export async function createPrompt(payload: CreatePromptDto): Promise<Prompt> {
    const { data } = await apiClient.post<Prompt>(BASE, payload);
    return data;
}

export async function getPrompts(params: GetPromptsParams = {}): Promise<PagedResponse<Prompt>> {
    const { data } = await apiClient.get<PagedResponse<Prompt>>(BASE, { params });
    return data;
}

export async function getPrompt(id: string): Promise<Prompt> {
    const { data } = await apiClient.get<Prompt>(`${BASE}/${id}`);
    return data;
}

export async function updatePrompt(id: string, payload: UpdatePromptDto): Promise<Prompt> {
    const { data } = await apiClient.put<Prompt>(`${BASE}/${id}`, payload);
    return data;
}

export async function deletePrompt(id: string): Promise<void> {
    await apiClient.delete(`${BASE}/${id}`);
}

export async function getLatestPrompt(): Promise<Prompt> {
    const { data } = await apiClient.get<Prompt>(`${BASE}/latest`);
    return data;
}
