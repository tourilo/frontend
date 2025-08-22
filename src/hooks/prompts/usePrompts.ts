import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";;
import type { PagedResponse } from "@/types/types";
import type {
    Prompt,
    CreatePromptDto,
    UpdatePromptDto,
    GetPromptsParams,
} from "@/types/types";
import {
    createPrompt,
    getPrompts,
    getPrompt,
    updatePrompt,
    deletePrompt,
    getLatestPrompt,
} from "@/api/prompts/promptService";


export function usePrompts(params: GetPromptsParams) {
    return useQuery<PagedResponse<Prompt>, Error>({
        queryKey: ["prompts", params],
        queryFn: () => getPrompts(params),
    });
}


export function usePrompt(id?: string, enabled: boolean = true) {
    return useQuery<Prompt, Error>({
        queryKey: ["prompt", id],
        queryFn: () => getPrompt(id as string),
        enabled: !!id && enabled,
    });
}


export function useLatestPrompt(enabled: boolean = true) {
    return useQuery<Prompt, Error>({
        queryKey: ["prompt-latest"],
        queryFn: getLatestPrompt,
        enabled,
    });
}


export function useCreatePrompt() {
    const qc = useQueryClient();
    return useMutation<Prompt, Error, CreatePromptDto>({
        mutationFn: createPrompt,
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["prompts"] });
            qc.invalidateQueries({ queryKey: ["prompt-latest"] });
        },
    });
}


export function useUpdatePrompt() {
    const qc = useQueryClient();
    return useMutation<Prompt, Error, { id: string; payload: UpdatePromptDto }>({
        mutationFn: ({ id, payload }) => updatePrompt(id, payload),
        onSuccess: (updated) => {
            qc.invalidateQueries({ queryKey: ["prompts"] });
            qc.invalidateQueries({ queryKey: ["prompt-latest"] });
            qc.setQueryData(["prompt", updated.id], updated);
        },
    });
}


export function useDeletePrompt() {
    const qc = useQueryClient();
    return useMutation<void, Error, string>({
        mutationFn: (id) => deletePrompt(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["prompts"] });
            qc.invalidateQueries({ queryKey: ["prompt-latest"] });
        },
    });
}
